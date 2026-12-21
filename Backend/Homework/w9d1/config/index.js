import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import { validate, integer, boolean } from './validate.js';

const env = process.env.NODE_ENV ?? 'development';
if (!['development', 'test', 'production'].includes(env)) throw new Error('Invalid NODE_ENV');
dotenv.config({ path: fileURLToPath(new URL('../.env.' + env, import.meta.url)), quiet: true });
const e = process.env;
validate({ ...e, NODE_ENV: env });

export default Object.freeze({
  env, isDevelopment: env === 'development', isProduction: env === 'production',
  host: e.HOST || 'localhost', port: integer('PORT', 5000, 65535),
  database: Object.freeze({ uri: e.MONGODB_URI, serverSelectionTimeoutMS: 5000 }),
  jwt: Object.freeze({ secret: e.JWT_SECRET, expires: e.JWT_EXPIRE || '7d', refreshExpires: e.JWT_REFRESH_EXPIRE || '30d' }),
  email: Object.freeze({ host: e.EMAIL_HOST, port: integer('EMAIL_PORT', 587, 65535), secure: boolean('EMAIL_SECURE', false),
    user: e.EMAIL_USER, password: e.EMAIL_PASSWORD, from: e.EMAIL_FROM }),
  upload: Object.freeze({ path: e.UPLOAD_PATH || './uploads', maxSize: integer('MAX_FILE_SIZE', 5242880),
    types: Object.freeze((e.ALLOWED_FILE_TYPES || 'image/jpeg,image/png').split(',').map(type => type.trim())) }),
  cors: Object.freeze({ origin: e.CLIENT_URL, credentials: true }),
  rateLimit: Object.freeze({ windowMinutes: integer('RATE_LIMIT_WINDOW', 15), max: integer('RATE_LIMIT_MAX', 100) }),
  logging: Object.freeze({ level: e.LOG_LEVEL || 'info', pretty: boolean('LOG_PRETTY', false) })
});
