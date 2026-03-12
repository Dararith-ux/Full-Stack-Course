import express from 'express';
const usersRouter = express.Router();
import { getAllUsers, getUserById, createUser, updateUser, deleteUser } from '../controllers/userController.js';
// All routes start with /api/users

// GET /api/users
usersRouter.get('/', getAllUsers);

// GET /api/users/:id
usersRouter.get('/:id', getUserById);

// POST /api/users
usersRouter.post('/', createUser);  

// PUT /api/users/:id
usersRouter.put('/:id', updateUser);

// DELETE /api/users/:id
usersRouter.delete('/:id', deleteUser);

export default usersRouter;
