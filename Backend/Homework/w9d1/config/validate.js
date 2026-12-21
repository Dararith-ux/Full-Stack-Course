export function validate(env) {
  const required = ['MONGODB_URI', 'JWT_SECRET', 'PORT', 'EMAIL_HOST', 'EMAIL_USER', 'EMAIL_PASSWORD', 'CLIENT_URL'];
  const missing = required.filter(key => !env[key]?.trim());
  if (missing.length) throw new Error('Missing environment variables: ' + missing.join(', '));
  if (!['development', 'production', 'test'].includes(env.NODE_ENV)) throw new Error('Invalid NODE_ENV');
  if (!/^mongodb(?:\+srv)?:\/\/.+/.test(env.MONGODB_URI)) throw new Error('Invalid MONGODB_URI');
  if (env.JWT_SECRET.length < 32) throw new Error('JWT_SECRET must have at least 32 characters');
}

export function integer(key, fallback, max = Number.MAX_SAFE_INTEGER) {
  const value = Number(process.env[key] ?? fallback);
  if (!Number.isSafeInteger(value) || value < 1 || value > max) throw new Error('Invalid ' + key);
  return value;
}

export function boolean(key, fallback) {
  const value = process.env[key] ?? String(fallback);
  if (!['true', 'false'].includes(value)) throw new Error('Invalid ' + key);
  return value === 'true';
}
