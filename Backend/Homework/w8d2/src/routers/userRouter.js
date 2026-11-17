import express from 'express';
import { createUser, getAllUser, getUserByUsername, getUserById, updateUser, deleteUser, followUser, unfollowUser,
     getFollowers, getFollowing
 } from '../controllers/userController.js';

import { getPostByUsername } from '../controllers/postController.js';
const userRouter = express.Router();


userRouter.get('/', getAllUser);
userRouter.get('/username/:username', getUserByUsername);
userRouter.post('/', createUser);
userRouter.get('/:id', getUserById);
userRouter.put('/:id', updateUser);
userRouter.delete('/:id', deleteUser);

userRouter.post('/:id/follow', followUser);
userRouter.post('/:id/unfollow', unfollowUser);
userRouter.get('/:id/followers', getFollowers);
userRouter.get('/:id/following', getFollowing);


userRouter.get('/username/:username/posts', getPostByUsername);

export default userRouter;