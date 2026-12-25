import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';

const env = process.env.NODE_ENV ?? 'development';

if (!['development', 'test', 'production'].includes(env)) {
  throw new Error('Invalid NODE_ENV');
}

dotenv.config({
  path: fileURLToPath(new URL(`../.env.${env}`, import.meta.url)),
  quiet: true
});

export default env;
