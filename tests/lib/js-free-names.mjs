/**
 * js-free-names.mjs — a small, dependency-free JavaScript scanner used by
 * tests/mock-scorer-defined.test.mjs.
 *
 * It is NOT a full parser. It tokenises well enough to (a) skip strings,
 * template literals, comments and regular-expression literals, (b) find a
 * named function's body, (c) list the identifiers that body READS but never
 * declares, and (d) list the names a script declares at its top level.
 * That is all the test needs, and it is tuned to the plain ES5/ES2015 style
 * the mastery pages are written in.
 *
 * Known limits (found by the apologia-engineer review, 2026-11-28; none bites
 * the current corpus, and the test's runtime half backs up the first two):
 *  - scopes are flattened: a name declared only inside a nested function counts
 *    as local to the whole outer function;
 *  - a regex literal straight after ")" (e.g. `if(x) /re/.test(t)`) is read as a
 *    division;
 *  - in `let {e, f:g}` both f and g are recorded as declared;
 *  - a top-level `var` inside an `if` block is not counted as a global.
 */

const KEYWORDS = new Set((
  'break case catch class const continue debugger default delete do else export extends ' +
  'finally for function if import in instanceof let new return super switch this throw try ' +
  'typeof var void while with yield await async of true false null undefined NaN Infinity ' +
  'static get set arguments'
).split(' '));

/* Tokens after which a "/" begins a regex literal rather than a division. */
const REGEX_PRECEDERS = new Set([
  '(', ',', '=', ':', '[', '!', '&', '|', '?', '{', '}', ';', '+', '-', '*', '%', '<', '>',
  '~', '^', '=>', '&&', '||', '==', '===', '!=', '!==', '+=', '-=', '*=', '/=', '??',
  'return', 'typeof', 'case', 'do', 'else', 'in', 'of', 'new', 'delete', 'void', 'throw', 'yield', 'await',
]);

/** Tokenise into {t:type, v:value, i:index}. Types: id, num, str, re, punc. */
export function tokenize(src) {
  const out = [];
  let i = 0;
  const n = src.length;
  const prevSig = () => (out.length ? out[out.length - 1] : null);
  while (i < n) {
    const c = src[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') { const e = src.indexOf('*/', i + 2); i = e < 0 ? n : e + 2; continue; }
    if (c === '"' || c === "'") {
      const s = i; i++;
      while (i < n && src[i] !== c) { if (src[i] === '\\') i++; i++; }
      i++; out.push({ t: 'str', v: src.slice(s, i), i: s }); continue;
    }
    if (c === '`') {
      // Template literal: record ${ ... } expressions so their identifiers count.
      const s = i; i++;
      while (i < n && src[i] !== '`') {
        if (src[i] === '\\') { i += 2; continue; }
        if (src[i] === '$' && src[i + 1] === '{') {
          let depth = 1, j = i + 2;
          while (j < n && depth) { if (src[j] === '{') depth++; else if (src[j] === '}') depth--; j++; }
          out.push({ t: 'punc', v: '(', i });
          for (const tk of tokenize(src.slice(i + 2, j - 1))) out.push({ ...tk, i: tk.i + i + 2 });
          out.push({ t: 'punc', v: ')', i: j - 1 });
          i = j; continue;
        }
        i++;
      }
      i++; out.push({ t: 'str', v: src.slice(s, i), i: s }); continue;
    }
    if (c === '/') {
      const p = prevSig();
      const isRe = !p || (p.t === 'punc' && REGEX_PRECEDERS.has(p.v) && p.v !== ')' && p.v !== ']') ||
        (p.t === 'id' && REGEX_PRECEDERS.has(p.v));
      if (isRe) {
        const s = i; i++;
        let inClass = false;
        while (i < n) {
          const d = src[i];
          if (d === '\\') { i += 2; continue; }
          if (d === '[') inClass = true;
          else if (d === ']') inClass = false;
          else if (d === '/' && !inClass) break;
          else if (d === '\n') break;
          i++;
        }
        i++;
        while (i < n && /[a-z]/i.test(src[i])) i++;
        out.push({ t: 're', v: src.slice(s, i), i: s }); continue;
      }
    }
    if (/[A-Za-z_$]/.test(c)) {
      const s = i; while (i < n && /[\w$]/.test(src[i])) i++;
      out.push({ t: 'id', v: src.slice(s, i), i: s }); continue;
    }
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[i + 1]))) {
      const s = i; while (i < n && /[\w.]/.test(src[i])) i++;
      out.push({ t: 'num', v: src.slice(s, i), i: s }); continue;
    }
    const three = src.slice(i, i + 3), two = src.slice(i, i + 2);
    const op = ['===', '!==', '...', '**=', '>>>', '??='].includes(three) ? three
      : ['=>', '&&', '||', '==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '++', '--', '??', '?.', '**'].includes(two) ? two : c;
    out.push({ t: 'punc', v: op, i }); i += op.length;
  }
  return out;
}

/** Index range [open, close] of the matching bracket token starting at `open`. */
function matchClose(toks, open) {
  const o = toks[open].v, cl = { '{': '}', '(': ')', '[': ']' }[o];
  let depth = 0;
  for (let k = open; k < toks.length; k++) {
    if (toks[k].t !== 'punc') continue;
    if (toks[k].v === o) depth++;
    else if (toks[k].v === cl && --depth === 0) return k;
  }
  return -1;
}

/** Collect the names declared by a parameter list / declarator (handles defaults and simple destructuring). */
function namesInBindingList(toks, start, end, into) {
  // Top-level identifiers in a comma list that are not the right-hand side of a default.
  let depth = 0, expectName = true;
  for (let k = start; k < end; k++) {
    const tk = toks[k];
    if (tk.t === 'punc') {
      if ('([{'.includes(tk.v)) depth++;
      else if (')]}'.includes(tk.v)) depth--;
      if (tk.v === ',' ) expectName = true;
      else if (tk.v === '=') expectName = false;
      else if (tk.v === ':' ) expectName = true; // {a: b} destructuring binds b
      continue;
    }
    if (tk.t === 'id' && expectName && !KEYWORDS.has(tk.v)) { into.add(tk.v); expectName = false; }
  }
}

/** Find `function NAME(` in a script; returns {params:[s,e], body:[s,e]} token ranges, or null. */
export function findFunction(toks, name) {
  for (let k = 0; k < toks.length - 2; k++) {
    if (toks[k].t === 'id' && toks[k].v === 'function' && toks[k + 1].v === name && toks[k + 2].v === '(') {
      const pClose = matchClose(toks, k + 2);
      const bOpen = pClose + 1;
      if (toks[bOpen]?.v !== '{') return null;
      return { params: [k + 3, pClose], body: [bOpen, matchClose(toks, bOpen)] };
    }
  }
  return null;
}

/** Names bound by the declarator list of the var/let/const at token k (stops at ; or a closing bracket). */
function declarators(toks, k, e, into) {
  // Walk the comma-separated declarator list at bracket depth 0.
  let depth = 0, expect = true;
  for (let j = k + 1; j < e; j++) {
    const u = toks[j];
    if (u.t === 'punc') {
      if ('([{'.includes(u.v)) {
        if (expect && (u.v === '[' || u.v === '{')) { // destructuring pattern
          const c = matchClose(toks, j);
          if (c < 0) break;
          namesInBindingList(toks, j + 1, c, into);
          j = c; expect = false; continue;
        }
        depth++;
      } else if (')]}'.includes(u.v)) { if (depth === 0) break; depth--; }
      else if (u.v === ';' && depth === 0) break;
      else if (u.v === ',' && depth === 0) expect = true;
      continue;
    }
    if (u.t === 'id' && expect && depth === 0) {
      if (u.v === 'of' || u.v === 'in') break;
      into.add(u.v); expect = false;
    }
  }
}

/** Every name declared anywhere inside [s,e] (var/let/const/function/params/catch/arrow params). */
function declaredWithin(toks, s, e, into = new Set()) {
  for (let k = s; k < e; k++) {
    const tk = toks[k];
    if (tk.t !== 'id') continue;
    if (tk.v === 'var' || tk.v === 'let' || tk.v === 'const') {
      declarators(toks, k, e, into);
    } else if (tk.v === 'function') {
      let j = k + 1;
      if (toks[j]?.t === 'id') { into.add(toks[j].v); j++; }
      if (toks[j]?.v === '(') namesInBindingList(toks, j + 1, matchClose(toks, j), into);
    } else if (tk.v === 'catch' && toks[k + 1]?.v === '(') {
      namesInBindingList(toks, k + 2, matchClose(toks, k + 1), into);
    } else if (tk.v === 'class' && toks[k + 1]?.t === 'id') {
      into.add(toks[k + 1].v);
    }
  }
  // Arrow functions: `x =>` and `(a, b) =>`
  for (let k = s; k < e; k++) {
    if (toks[k].v !== '=>') continue;
    const p = toks[k - 1];
    if (p?.t === 'id') into.add(p.v);
    else if (p?.v === ')') {
      let depth = 0, j = k - 1;
      for (; j >= s; j--) { if (toks[j].v === ')') depth++; else if (toks[j].v === '(' && --depth === 0) break; }
      namesInBindingList(toks, j + 1, k - 1, into);
    }
  }
  return into;
}

/** Identifiers READ inside [s,e]: not property names, not object keys, not labels. */
function referencedWithin(toks, s, e) {
  const refs = new Map();
  for (let k = s; k < e; k++) {
    const tk = toks[k];
    if (tk.t !== 'id' || KEYWORDS.has(tk.v)) continue;
    const prev = toks[k - 1], next = toks[k + 1];
    if (prev && (prev.v === '.' || prev.v === '?.')) continue;        // obj.prop
    if (next && next.v === ':' && prev && (prev.v === '{' || prev.v === ',')) continue; // {key: ...}
    if (!refs.has(tk.v)) refs.set(tk.v, tk.i);
  }
  return refs;
}

/** Names a function reads that it does not declare itself (its free variables). */
export function freeNamesOf(src, fnName) {
  const toks = tokenize(src);
  const fn = findFunction(toks, fnName);
  if (!fn) return null;
  const local = new Set();
  namesInBindingList(toks, fn.params[0], fn.params[1], local);
  declaredWithin(toks, fn.body[0] + 1, fn.body[1], local);
  const refs = referencedWithin(toks, fn.body[0] + 1, fn.body[1]);
  return [...refs.keys()].filter((name) => !local.has(name));
}

/** Names declared at the TOP LEVEL of a script (depth 0), plus `window.X =` assignments anywhere. */
export function topLevelNames(src) {
  const toks = tokenize(src);
  const names = new Set();
  // Mark depth for every token.
  let depth = 0;
  const depthAt = toks.map((tk) => {
    const d = depth;
    if (tk.t === 'punc') { if ('([{'.includes(tk.v)) depth++; else if (')]}'.includes(tk.v)) depth--; }
    return tk.t === 'punc' && ')]}'.includes(tk.v) ? depth : d;
  });
  for (let k = 0; k < toks.length; k++) {
    const tk = toks[k];
    if (depthAt[k] === 0 && tk.t === 'id' && ['var', 'let', 'const', 'function', 'class', 'async'].includes(tk.v)) {
      // declaredWithin on just this statement's span
      let j = k + 1;
      while (j < toks.length && !(depthAt[j] === 0 && toks[j].v === ';') &&
             !(tk.v === 'function' && toks[j].v === '{' && depthAt[j] === 0)) j++;
      if (tk.v === 'function' || tk.v === 'class' || tk.v === 'async') {
        const nameTok = toks[k + 1]?.v === 'function' ? toks[k + 2] : toks[k + 1];
        if (nameTok?.t === 'id') names.add(nameTok.v);
      } else {
        declarators(toks, k, j, names);
      }
    }
    // window.X = ... / globalThis.X = ... (anywhere)
    if (tk.t === 'id' && (tk.v === 'window' || tk.v === 'globalThis' || tk.v === 'self') &&
        toks[k + 1]?.v === '.' && toks[k + 2]?.t === 'id' && toks[k + 3]?.v === '=') {
      names.add(toks[k + 2].v);
    }
  }
  return names;
}
