// Pull the visible answer out of a Messages API response.
//
// Current Claude models always think, so a reply can OPEN with a `thinking` block.
// Reading content[0].text then finds nothing and the endpoint errors on a good
// answer. Select blocks by type instead. A refusal is HTTP 200 with
// stop_reason "refusal" (its partial text must not be shown), so it returns ''
// and the caller's no-answer branch runs, including its crisis fallback.
export function replyText(data) {
  if (!data || data.stop_reason === 'refusal' || !Array.isArray(data.content)) return '';
  return data.content
    .filter((b) => b && b.type === 'text' && typeof b.text === 'string')
    .map((b) => b.text)
    .join('')
    .trim();
}
