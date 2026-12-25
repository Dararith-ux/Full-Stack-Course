import config from '../../config/index.js';
import {uploadSingle, uploadMultiple, deleteImage} from '../controller/uploadController.js';
import {uploadSingleMiddleware, uploadMultipleMiddleware, legacyMultipleMiddleware} from '../middleware/upload.js';
import express from 'express';
import multer from 'multer';

const uploadRouter = express.Router();

uploadRouter.post(['/single', '/image'], uploadSingleMiddleware, uploadSingle);
uploadRouter.post('/images', uploadMultipleMiddleware, uploadMultiple);
uploadRouter.post('/multiple', legacyMultipleMiddleware, uploadMultiple);
uploadRouter.delete('/:filename', deleteImage);

uploadRouter.use((error, req, res, next) => {
    if (!(error instanceof multer.MulterError) && error.status !== 400) {
        return next(error);
    }

    const field = ({ '/images': 'images', '/multiple': 'files' })[req.path] || 'image';
    const messages = {
        LIMIT_UNEXPECTED_FILE: `Check the number of files and use the form-data field "${field}"`,
        LIMIT_FILE_SIZE: `Each image must be ${config.upload.maxSize} bytes or smaller`,
        LIMIT_FILE_COUNT: 'Upload at most 10 images'
    };
    res.status(400).json({ success: false, message: messages[error.code] || error.message });
});

export default uploadRouter;