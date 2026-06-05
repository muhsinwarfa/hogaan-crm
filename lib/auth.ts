/**
 * Passcode session helpers — Edge-runtime safe (used by middleware) and Node-safe
 * (used by the /api/unlock route). Relies only on the Web Crypto global, available
 * in both runtimes. No secrets are ever logged.
 *
 * The session cookie holds an opaque token = HMAC-SHA256(key=passcode, "hogaan-crm-v1"),
 * never the raw passcode. Middleware recomputes the expected token and compares.
 */

export const SESSION_COOKIE = "hogaan_session";

const SESSION_MESSAGE = "hogaan-crm-v1";

/** Hex-encode an ArrayBuffer. */
function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** HMAC-SHA256(key, message) -> hex string. */
async function hmacHex(key: string, message: string): Promise<string> {
  const enc = new TextEncoder();
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    enc.encode(key),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", cryptoKey, enc.encode(message));
  return toHex(signature);
}

/** Derive the session token for a given passcode. */
export async function sessionToken(passcode: string): Promise<string> {
  return hmacHex(passcode, SESSION_MESSAGE);
}

/**
 * Constant-time string comparison. Returns false fast only on length mismatch
 * (an acceptable length leak for a single shared internal passcode).
 */
export function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

/** True when the cookie token matches the token derived from the configured passcode. */
export async function verifySession(
  cookieValue: string | undefined,
  passcode: string,
): Promise<boolean> {
  if (!cookieValue || !passcode) return false;
  const expected = await sessionToken(passcode);
  return timingSafeEqual(cookieValue, expected);
}
