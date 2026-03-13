import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

mongoose.set('strictQuery', true);
mongoose.set('runValidators', true);

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_ATLAS;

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