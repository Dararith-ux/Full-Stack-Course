import express from 'express';
import { createUser, getAllUser, getUserById, updateUser, deleteUser, followUser, unfollowUser,
     getFollowers, getFollowing
 } from '../controllers/userController.js';

const userRouter = express.Router();


userRouter.get('/', getAllUser);
userRouter.post('/', createUser);
userRouter.get('/:id', getUserById);
userRouter.put('/:id', updateUser);
userRouter.delete('/:id', deleteUser);

userRouter.post('/:id/follow', followUser);
userRouter.post('/:id/unfollow', unfollowUser);
userRouter.get('/:id/followers', getFollowers);
userRouter.get('/:id/following', getFollowing);

export default userRouter;