/**
 * Decode a JWT without verifying the signature (client-side tokens are readable
 * by anyone holding them anyway). Verifies `exp` when asked.
 * Throws on malformed input.
 */

const base64UrlDecode = (part) => {
  const b64 = part.replace(/-/g, '+').replace(/_/g, '/');
  const pad = b64.length % 4 ? '='.repeat(4 - (b64.length % 4)) : '';
  const json = atob(b64 + pad);
  // UTF-8 safe decode
  return decodeURIComponent(
    json
      .split('')
      .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
      .join('')
  );
};

/** @returns {{ header: object, payload: object, signature: string }} */
export function decodeJwt(token) {
  const parts = String(token).trim().split('.');
  if (parts.length < 2 || parts.some((p) => p.length === 0 && p !== parts[2])) {
    throw new Error('Invalid JWT: expected header.payload(.signature)');
  }
  return {
    header: JSON.parse(base64UrlDecode(parts[0])),
    payload: JSON.parse(base64UrlDecode(parts[1])),
    signature: parts[2] ?? null,
  };
}

/** True when the token's `exp` claim is in the past (missing exp = not expired). */
export function isExpired(token, now = Date.now()) {
  const { payload } = decodeJwt(token);
  if (typeof payload.exp !== 'number') return false;
  return payload.exp * 1000 < now;
}
