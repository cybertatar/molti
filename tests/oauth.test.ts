import { describe, expect, it } from 'vitest';
import { parseClientIds, verifyProviderJwt } from '../src/oauth';

function b64url(input: Uint8Array | string): string {
  const bytes = typeof input === 'string' ? new TextEncoder().encode(input) : input;
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

async function createTestKeyPair() {
  const pair = (await crypto.subtle.generateKey(
    {
      name: 'RSASSA-PKCS1-v1_5',
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: 'SHA-256',
    },
    true,
    ['sign', 'verify'],
  )) as CryptoKeyPair;
  const pubJwk = (await crypto.subtle.exportKey('jwk', pair.publicKey)) as JsonWebKey & { kid?: string };
  pubJwk.kid = 'test-key-1';
  return { privateKey: pair.privateKey, jwks: { keys: [pubJwk] } };
}

async function signJwt(privateKey: CryptoKey, payload: Record<string, unknown>, header: Record<string, unknown> = {}) {
  const headSeg = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT', kid: 'test-key-1', ...header }));
  const paySeg = b64url(JSON.stringify(payload));
  const data = new TextEncoder().encode(`${headSeg}.${paySeg}`);
  const sig = new Uint8Array(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, data));
  return `${headSeg}.${paySeg}.${b64url(sig)}`;
}

describe('OAuth JWT verification', () => {
  it('accepts a valid RS256 token and extracts identity fields', async () => {
    const { privateKey, jwks } = await createTestKeyPair();
    const nowSec = Math.floor(Date.now() / 1000);
    const token = await signJwt(privateKey, {
      iss: 'https://accounts.google.com',
      aud: 'client-123',
      sub: 'google-sub-42',
      email: 'user@example.com',
      given_name: 'Daniil',
      exp: nowSec + 3600,
    });

    const verified = await verifyProviderJwt(token, {
      jwks,
      issuers: ['accounts.google.com', 'https://accounts.google.com'],
      audiences: ['client-123'],
      nowSec,
    });
    expect(verified).toEqual({ sub: 'google-sub-42', email: 'user@example.com', name: 'Daniil' });
  });

  it('rejects expired tokens, wrong audience, wrong issuer, and tampered signatures', async () => {
    const { privateKey, jwks } = await createTestKeyPair();
    const nowSec = 1_700_000_000;
    const opts = {
      jwks,
      issuers: ['https://appleid.apple.com'],
      audiences: ['com.molti.app'],
      nowSec,
    };

    const expired = await signJwt(privateKey, { iss: 'https://appleid.apple.com', aud: 'com.molti.app', sub: 's1', exp: nowSec - 1 });
    expect(await verifyProviderJwt(expired, opts)).toBeNull();

    const wrongAud = await signJwt(privateKey, { iss: 'https://appleid.apple.com', aud: 'other.app', sub: 's1', exp: nowSec + 100 });
    expect(await verifyProviderJwt(wrongAud, opts)).toBeNull();

    const wrongIss = await signJwt(privateKey, { iss: 'https://evil.example', aud: 'com.molti.app', sub: 's1', exp: nowSec + 100 });
    expect(await verifyProviderJwt(wrongIss, opts)).toBeNull();

    const valid = await signJwt(privateKey, { iss: 'https://appleid.apple.com', aud: 'com.molti.app', sub: 's1', exp: nowSec + 100 });
    const [h, p, s] = valid.split('.');
    const tampered = `${h}.${b64url(JSON.stringify({ iss: 'https://appleid.apple.com', aud: 'com.molti.app', sub: 'admin', exp: nowSec + 100 }))}.${s}`;
    expect(await verifyProviderJwt(tampered, opts)).toBeNull();
    expect(await verifyProviderJwt('not-a-jwt', opts)).toBeNull();
  });

  it('splits comma-separated client IDs safely', () => {
    expect(parseClientIds(' a, b ,, c ')).toEqual(['a', 'b', 'c']);
    expect(parseClientIds(undefined)).toEqual([]);
  });
});
