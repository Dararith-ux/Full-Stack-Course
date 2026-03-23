import express from 'express';
const tasksRouter = express.Router();
import {createTask, getAllTasks, getTaskById, updateTaskById, deleteTaskById} from '../controllers/tasksController.js'
import asyncHandler from 'express-async-handler'
tasksRouter.get('/', asyncHandler(getAllTasks));
tasksRouter.get('/:id', asyncHandler(getTaskById))
tasksRouter.post('/', asyncHandler(createTask))
tasksRouter.put('/:id',asyncHandler(updateTaskById))
tasksRouter.delete('/:id', asyncHandler(deleteTaskById))
export default tasksRouter;