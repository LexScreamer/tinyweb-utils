/**
 * Query-string helpers that keep `+` and `%20` straight:
 * `+` means space ONLY in query values (form encoding), never in paths.
 */

/** Build a query string from an object; skips null/undefined/'' values. */
export function buildQuery(params) {
  const parts = [];
  for (const [key, value] of Object.entries(params)) {
    if (value === null || value === undefined || value === '') continue;
    parts.push(encodeURIComponent(key) + '=' + encodeURIComponent(value));
  }
  return parts.length ? '?' + parts.join('&') : '';
}

/** Parse a query string into an object. `+` in values decodes to a space. */
export function parseQuery(query) {
  const q = query.startsWith('?') ? query.slice(1) : query;
  const out = {};
  for (const pair of q.split('&')) {
    if (!pair) continue;
    const [key, value = ''] = pair.split('=');
    const k = decodeURIComponent(key);
    out[k] = decodeURIComponent(value.replace(/\+/g, ' '));
  }
  return out;
}

/** Decode percent-encoded text; returns the input unchanged on malformed sequences. */
export function percentDecode(text) {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}
