import express from 'express';
const postRouter = express.Router();
import { getAllPosts, getPostById, createPost, updatePost, deletePost } from '../controllers/postController.js';
// All routes start with /api/posts   

postRouter.get('/', getAllPosts);

postRouter.get('/:id', getPostById);  

postRouter.post('/', createPost);

postRouter.put('/:id', updatePost);

postRouter.delete('/:id', deletePost);

export default postRouter;
