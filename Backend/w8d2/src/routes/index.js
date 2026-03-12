import express from 'express';
const router = express.Router();

import usersRouter from './users.js';
import postsRouter from './posts.js';

// Mount routers
router.use('/users', usersRouter);
router.use('/posts', postsRouter);

export default router;