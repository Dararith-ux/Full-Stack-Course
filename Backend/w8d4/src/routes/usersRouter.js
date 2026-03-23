import express from 'express';
const usersRouter = express.Router();
import {createUser, getAllUsers, getUserById, updateUserById, deleteUserById} from '../controllers/usersController.js'
usersRouter.get('/', getAllUsers);
usersRouter.get('/:id', getUserById)
usersRouter.post('/', createUser)
usersRouter.put('/:id',updateUserById)
usersRouter.delete('/:id', deleteUserById)
export default usersRouter;