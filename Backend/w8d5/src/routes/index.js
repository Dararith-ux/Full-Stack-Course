import express from 'express'
const router = express.Router();
import tasksRouter from './tasksRouter.js'
import usersRouter from './usersRouter.js'
import postsRouter from './postsRouter.js'
import filesRouter from './filesRouter.js'
import awsS3Router from './awsS3Router.js'
import registerRouter from './registerRouter.js'
import loginRouter from './loginRouter.js'
router.use('/aws-s3', awsS3Router);
router.use('/tasks', tasksRouter);
router.use('/users', usersRouter);
router.use('/posts', postsRouter);
router.use('/files', filesRouter);
router.use('/register', registerRouter);
router.use('/login', loginRouter);
export default router;