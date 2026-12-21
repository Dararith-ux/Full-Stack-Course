import express from 'express';
import userRoutes from './routes/userRoutes.js';
import postRoutes from './routes/postRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import commentRoutes from './routes/commentRoutes.js';

import uploadRouter from './routes/uploadRoute.js';
import config from '../config/index.js';

const app = express();
app.use(express.json());
app.use('/health', (req, res) => res.send('OK'));
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/comments', commentRoutes);

app.get('/', (req, res) => res.send('Hello World!'));
app.use('/uploads', express.static(config.upload.path));
app.use('/api/upload', uploadRouter);

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern)[0];
    const message = field === 'email' ? 'Email already registered' : 'Slug already exists';
    return res.status(400).json({ success: false, errors: [{ field, message }] });
  }
  const status = error.status || 500;
  res.status(status).json({ success: false, message: status < 500 ? error.message : 'Internal server error' });
});

export default app;
