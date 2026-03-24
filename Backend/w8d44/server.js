import express from 'express';
import connectDB from './src/configs/database.js';
import apiRouter from './src/routes/index.js';
import { notFoundHandler, errorHandler } from './src/middlewares/errorMiddleware.js';

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use('/api',apiRouter );

// Handle unknown routes + all thrown errors as JSON
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
