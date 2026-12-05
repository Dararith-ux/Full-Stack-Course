import express from 'express';
import {createPost, getPostById, getAllPosts, getPostByUsername, updatePost, deletePost, getFeed, getPostsByUser, changeLike, addComment, deleteComment} from '../controllers/postController.js';

const postRouter = express.Router();

postRouter.post('/', createPost);
postRouter.get('/', getAllPosts);
postRouter.get('/users/username/:username/posts', getPostByUsername);
postRouter.get('/:id', getPostById);
postRouter.put('/:id', updatePost);
postRouter.delete('/:id', deletePost);

postRouter.get('/feed/:userId', getFeed);
postRouter.get('/user/:userId', getPostsByUser);
postRouter.post('/:id/like', changeLike);
postRouter.delete('/:id/unlike', changeLike);
postRouter.post('/:id/comments', addComment);
postRouter.delete('/:postId/comments/:commentId', deleteComment);

export default postRouter;