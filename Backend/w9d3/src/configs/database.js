import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load w8d5/.env reliably regardless of where the node command is executed.
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

mongoose.set('strictQuery', true);
mongoose.set('runValidators', true);

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_ATLAS;
    if (!uri) {
      throw new Error('MONGO_ATLAS is missing. Check your .env file.');
    }

    await mongoose.connect(uri);

    console.log('✅ Connected to MongoDB');

    mongoose.connection.on('connected', () => {
      console.log('Mongoose connected to MongoDB');
    });

    mongoose.connection.on('error', (err) => {
      console.error('Mongoose connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('Mongoose disconnected');
    });

    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('Mongoose connection closed');
      process.exit(0);
    });

  } catch (err) {
    console.error('❌ Connection error:', err);
    process.exit(1);
  }
};

export default connectDB;
