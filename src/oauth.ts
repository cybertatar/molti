/**
 * Minimal zero-dependency RS256 JWT verifier using Web Crypto (`crypto.subtle`).
 * Works natively in Cloudflare Workers and Node 24 / Vitest.
 */
export interface VerifiedIdentity {
  sub: string;
  email: string | null;
  name: string | null;
}

export interface VerifyJwtOptions {
  jwksUrl?: string;
  /** Optional inline JWKS for tests to avoid network fetches. */
  jwks?: { keys: (JsonWebKey & { kid?: string; alg?: string })[] };
  issuers: string[];
  audiences: string[];
  nowSec?: number;
}

interface JwksCacheEntry {
  keys: (JsonWebKey & { kid?: string; alg?: string })[];
  expiresAt: number;
}

const jwksCache = new Map<string, JwksCacheEntry>();

function base64UrlDecode(input: string): Uint8Array {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(input.length / 4) * 4, '=');
  const bin = atob(padded);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function parseJsonSegment<T>(seg: string): T | null {
  try {
    return JSON.parse(new TextDecoder().decode(base64UrlDecode(seg))) as T;
  } catch {
    return null;
  }
}

async function loadJwks(opts: VerifyJwtOptions): Promise<(JsonWebKey & { kid?: string; alg?: string })[] | null> {
  if (opts.jwks) return opts.jwks.keys;
  if (!opts.jwksUrl) return null;

  const now = Date.now();
  const cached = jwksCache.get(opts.jwksUrl);
  if (cached && cached.expiresAt > now) return cached.keys;

  try {
    const res = await fetch(opts.jwksUrl);
    if (!res.ok) return null;
    const body = (await res.json()) as { keys?: (JsonWebKey & { kid?: string; alg?: string })[] };
    if (!Array.isArray(body.keys)) return null;
    jwksCache.set(opts.jwksUrl, { keys: body.keys, expiresAt: now + 60 * 60_000 });
    return body.keys;
  } catch {
    return null;
  }
}

interface JwtHeader {
  alg?: string;
  kid?: string;
}

interface JwtPayload {
  iss?: string;
  aud?: string | string[];
  sub?: string;
  exp?: number;
  email?: string;
  name?: string;
  given_name?: string;
}

export async function verifyProviderJwt(token: string, opts: VerifyJwtOptions): Promise<VerifiedIdentity | null> {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [headerSeg, payloadSeg, sigSeg] = parts;

  const header = parseJsonSegment<JwtHeader>(headerSeg);
  const payload = parseJsonSegment<JwtPayload>(payloadSeg);
  if (!header || !payload) return null;

  if (header.alg !== 'RS256') return null;
  if (!payload.sub || typeof payload.sub !== 'string') return null;
  if (!payload.iss || !opts.issuers.includes(payload.iss)) return null;

  const audList = Array.isArray(payload.aud) ? payload.aud : payload.aud ? [payload.aud] : [];
  if (opts.audiences.length === 0 || !audList.some((a) => opts.audiences.includes(a))) return null;

  const nowSec = opts.nowSec ?? Math.floor(Date.now() / 1000);
  if (typeof payload.exp !== 'number' || payload.exp <= nowSec) return null;

  const keys = await loadJwks(opts);
  if (!keys || keys.length === 0) return null;

  const jwk = header.kid ? keys.find((k) => k.kid === header.kid) : keys[0];
  if (!jwk) return null;

  try {
    const key = await crypto.subtle.importKey(
      'jwk',
      jwk,
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
      false,
      ['verify'],
    );
    const data = new TextEncoder().encode(`${headerSeg}.${payloadSeg}`);
    const sig = base64UrlDecode(sigSeg);
    const valid = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, sig as BufferSource, data);
    if (!valid) return null;
  } catch {
    return null;
  }

  return {
    sub: payload.sub,
    email: typeof payload.email === 'string' ? payload.email : null,
    name: typeof payload.given_name === 'string'
      ? payload.given_name
      : typeof payload.name === 'string'
        ? payload.name
        : null,
  };
}

/** Splits comma-separated OAuth client IDs from env vars. */
export function parseClientIds(raw: string | undefined): string[] {
  return (raw ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}
