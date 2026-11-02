import express from 'express';
import { createUser, getAllUser, getUserById, updateUser, deleteUser } from '../controllers/userController.js';

const userRouter = express.Router();


userRouter.get('/', getAllUser);
userRouter.post('/', createUser);
userRouter.get('/:id', getUserById);
userRouter.put('/:id', updateUser);
userRouter.delete('/:id', deleteUser);

export default userRouter;