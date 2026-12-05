import express from 'express';
import { createUser, getAllUser, getUserByUsername, getUserById, updateUser, deleteUser, followUser, unfollowUser,
     getFollowers, getFollowing, isFollowing
 } from '../controllers/userController.js';

import { getPostByUsername, getPostsByUser } from '../controllers/postController.js';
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

userRouter.get('/:id/posts', getPostsByUser);
userRouter.get('/:id/is-following/:targetId', isFollowing);
userRouter.delete('/:id/unfollow', unfollowUser);

export default userRouter;