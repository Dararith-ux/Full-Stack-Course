import {uploadSingle, uploadMultiple} from '../controller/uploadController.js';
import {uploadSingleMiddleware, uploadMultipleMiddleware} from '../middleware/upload.js';
import express from 'express';

const uploadRouter = express.Router();

uploadRouter.post('/single', uploadSingleMiddleware, uploadSingle);
uploadRouter.post('/multiple', uploadMultipleMiddleware, uploadMultiple);

export default uploadRouter;