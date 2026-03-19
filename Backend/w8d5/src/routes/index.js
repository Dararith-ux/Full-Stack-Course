import express from 'express'
const router = express.Router();
import tasksRouter from './tasksRouter.js'
import usersRouter from './usersRouter.js'

router.use('/tasks', tasksRouter);
router.use('/users', usersRouter);
export default router;