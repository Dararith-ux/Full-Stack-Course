// Optional development data. Run with npm run seed.
import { ObjectId } from 'mongodb';
import config from '../config/index.js';
import { connectDatabase } from '../config/database.js';

if (config.isProduction) throw new Error('Seed data is for development and test only');
const { db, client } = await connectDatabase();
try {
  for (const [collection, id, data] of [
    ['users', '000000000000000000000001', { name: 'Student', email: 'student@example.com' }],
    ['categories', '000000000000000000000002', { name: 'Technology', slug: 'technology' }]
  ]) {
    await db.collection(collection).updateOne({ _id: new ObjectId(id) }, { $setOnInsert: data }, { upsert: true });
  }
} finally {
  await client.close();
}
