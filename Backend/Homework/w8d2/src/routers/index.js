import express from 'express';

import userRouter from './userRouter.js';
import postRouter from './postRouter.js';
const router = express.Router();

router.use('/users', userRouter);
router.use('/posts', postRouter);




router.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  const invalid = ['ValidationError', 'CastError'].includes(error.name);
  res.status(invalid ? 400 : 500).json({ message: invalid ? error.message : 'Internal server error' });
});

export default router;