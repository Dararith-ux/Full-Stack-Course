import express from 'express'
const router = express.Router();
import tasksRouter from './tasksRouter.js'

router.use('/tasks', tasksRouter);
export default router;