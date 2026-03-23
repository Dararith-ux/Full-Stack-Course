import express from 'express';
import connectDB from './src/configs/database.js';
import apiRouter from './src/routes/index.js';

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use('/api',apiRouter );

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});