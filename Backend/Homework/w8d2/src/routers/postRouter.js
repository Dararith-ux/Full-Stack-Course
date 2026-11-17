import express from 'express';
import {createPost, getPostById, getAllPosts, getPostByUsername, updatePost, deletePost} from '../controllers/postController.js';

const postRouter = express.Router();

postRouter.post('/', createPost);
postRouter.get('/', getAllPosts);
postRouter.get('/users/username/:username/posts', getPostByUsername);
postRouter.get('/:id', getPostById);
postRouter.put('/:id', updatePost);
postRouter.delete('/:id', deletePost);

export default postRouter;