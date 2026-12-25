import { MongoClient } from 'mongodb';
import config from './index.js';

export async function connectDatabase() {
  const client = new MongoClient(config.database.uri, { serverSelectionTimeoutMS: config.database.serverSelectionTimeoutMS });
  try {
    await client.connect();
    const db = client.db();
    await db.collection('users').createIndex({ email: 1 }, { unique: true });
    await db.collection('categories').createIndex({ slug: 1 }, { unique: true });
    return { client, db };
  } catch (error) {
    await client.close();
    throw error;
  }
}
