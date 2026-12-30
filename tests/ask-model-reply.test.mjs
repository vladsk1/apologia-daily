// Runs the real /api/ask handler against simulated model replies. No network.
import test from 'node:test';
import assert from 'node:assert/strict';
process.env.ANTHROPIC_API_KEY = 'test-key';
delete process.env.SUPABASE_SERVICE_ROLE_KEY;
delete process.env.SUPABASE_SERVICE_KEY;
const { default: handler } = await import('../api/ask.js');
const { CRISIS_REPLY } = await import('../lib/crisis.js');

let ip = 0;
async function ask(question, verdict, reply, status = 200) {
  const sent = [];
  const realFetch = globalThis.fetch, realError = console.error;
  console.error = () => {};
  globalThis.fetch = async (url, init) => {
    assert.match(String(url), /api\.anthropic\.com/, 'unexpected network call');
    sent.push({ headers: init.headers, body: JSON.parse(init.body) });
    const data = sent.length === 1 ? { content: [{ type: 'text', text: verdict }] } : reply;
    const code = sent.length === 1 ? 200 : status;
    return { ok: code === 200, status: code, json: async () => data, text: async () => 'err' };
  };
  const out = { code: 200 };
  const res = { setHeader() {}, status(c) { out.code = c; return res; }, json(b) { out.body = b; return res; }, end() { return res; } };
  try {
    await handler({ method: 'POST', headers: { 'x-real-ip': `10.0.0.${++ip}` }, body: { question } }, res);
  } finally { globalThis.fetch = realFetch; console.error = realError; }
  return { ...out, sent };
}
const Q = 'What is the evidence for the resurrection of Jesus?';
const VEILED = "I can't see the point of going on like this anymore.";
const thinking = { type: 'thinking', thinking: '', signature: 'x' };

test('ask reads the answer when the reply opens with a thinking block', async () => {
  const r = await ask(Q, 'ONTOPIC', { stop_reason: 'end_turn', content: [thinking, { type: 'text', text: 'The answer.' }] });
  assert.equal(r.code, 200);
  assert.equal(r.body.answer, 'The answer.');
  const { body } = r.sent[1];
  assert.notEqual(body.model, 'claude-sonnet-4-5-20250929', 'retired model');
  assert.ok(body.max_tokens >= 2500, 'no room for thinking on top of the answer');
  for (const k of ['temperature', 'top_p', 'top_k']) assert.ok(!(k in body), `${k} is rejected by current models`);
});

test('ask never shows the partial text of a refused reply', async () => {
  const r = await ask(Q, 'ONTOPIC', { stop_reason: 'refusal', content: [{ type: 'text', text: 'partial' }] });
  assert.equal(r.code, 500);
  assert.ok(!JSON.stringify(r.body).includes('partial'));
});

test('distress only the classifier can see still gets the pastoral reply when the model fails', async () => {
  for (const [reply, status] of [
    [{ stop_reason: 'refusal', content: [] }, 200],
    [{ stop_reason: 'max_tokens', content: [thinking] }, 200],
    [{}, 529],
  ]) {
    const r = await ask(VEILED, 'PASTORAL', reply, status);
    assert.equal(r.code, 200);
    assert.equal(r.body.answer, CRISIS_REPLY);
  }
});
