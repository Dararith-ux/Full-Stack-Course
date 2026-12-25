import app from './src/app.js';
import config from './config/index.js';
import { connectDatabase } from './config/database.js';

try {
  const { client, db } = await connectDatabase();
  app.locals.db = db;
  const server = app.listen(config.port, config.host, () => {
    console.log(`Blog API (${config.env}) listening on http://${config.host}:${config.port}`);
  });
  for (const signal of ['SIGTERM', 'SIGINT']) {
    process.once(signal, () => server.close(() => client.close()));
  }
} catch (error) {
  console.error('Database startup failed:', error.name, '— check MONGODB_URI and database availability.');
  process.exitCode = 1;
}
