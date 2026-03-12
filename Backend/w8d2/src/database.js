import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
// Connection URI
const uri = process.env.MONGO_ATLAS
// Connect to MongoDB
mongoose.connect(uri)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ Connection error:', err));

export default mongoose;