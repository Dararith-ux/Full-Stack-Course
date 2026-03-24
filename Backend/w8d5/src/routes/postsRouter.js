import express from 'express';
const postsRouter = express.Router();
import { createPost, getAllPosts, getPostById, updatePostById, deletePostById } from '../controllers/postsController.js'
import { body, validationResult } from 'express-validator';
postsRouter.get('/', getAllPosts);
postsRouter.get('/:id', getPostById)

postsRouter.post(
    '/',
    [
        body('texts')
            .trim()
            .isLength({ min: 2, max: 100 })
            .withMessage('Texts must be between 2 and 100 characters long'),

        body('content')
            .trim()
            .isLength({ min: 10, max: 1000 })
            .withMessage('Content must be between 10 and 1000 characters long'),

        body('author')
            .isMongoId()
            .withMessage('Invalid author ID')
    ],
    (req, res, next) => {
        const errors = validationResult(req)

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            })
        }

        next()
    },
    createPost
)
postsRouter.put('/:id', updatePostById)
postsRouter.delete('/:id', deletePostById)
export default postsRouter;