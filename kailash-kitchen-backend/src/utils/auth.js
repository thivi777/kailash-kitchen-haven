import crypto from 'node:crypto';

export function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
  if (!stored || !stored.includes(':')) return false;
  const [salt, originalHex] = stored.split(':');
  const derived = crypto.scryptSync(String(password), salt, 64);
  const original = Buffer.from(originalHex, 'hex');
  if (derived.length !== original.length) return false;
  return crypto.timingSafeEqual(derived, original);
}

function getSecret() {
  return process.env.ADMIN_TOKEN_SECRET || 'kkh-dev-secret-change-in-production';
}

export function validateProductionConfig() {
  if (process.env.NODE_ENV !== 'production') return;

  const required = [
    'MONGODB_URI',
    'ADMIN_OWNER_USER',
    'ADMIN_OWNER_PASS',
    'ADMIN_TOKEN_SECRET',
    'CORS_ORIGINS',
  ];
  const missing = required.filter((key) => !process.env[key]?.trim());
  if (missing.length) {
    throw new Error(`Missing required production environment variables: ${missing.join(', ')}`);
  }
  if (process.env.ADMIN_OWNER_PASS.length < 12) {
    throw new Error('ADMIN_OWNER_PASS must be at least 12 characters in production.');
  }
  if (process.env.ADMIN_TOKEN_SECRET.length < 32) {
    throw new Error('ADMIN_TOKEN_SECRET must be at least 32 characters in production.');
  }
  if (process.env.CORS_ORIGINS.split(',').some((origin) => /localhost|127\.0\.0\.1/i.test(origin))) {
    throw new Error('CORS_ORIGINS must not include localhost in production.');
  }
}

export function signAdminToken(user) {
  const payload = {
    sub: user.username,
    name: user.name,
    role: user.role,
    userVersion: user.updatedAt || user.createdAt,
    exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAdminToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  const expectedSig = crypto
    .createHmac('sha256', getSecret())
    .update(encoded)
    .digest('base64url');

  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (
      typeof payload.sub !== 'string' ||
      !['owner', 'staff'].includes(payload.role) ||
      !payload.userVersion ||
      !Number.isFinite(payload.exp) ||
      Date.now() > payload.exp
    ) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}
