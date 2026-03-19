import express from 'express';
const postsRouter = express.Router();
import {createPost, getAllPosts, getPostById, updatePostById, deletePostById} from '../controllers/postsController.js'
postsRouter.get('/', getAllPosts);
postsRouter.get('/:id', getPostById)
postsRouter.post('/', createPost)
postsRouter.put('/:id',updatePostById)
postsRouter.delete('/:id', deletePostById)
export default postsRouter;