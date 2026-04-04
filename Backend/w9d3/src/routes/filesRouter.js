import express from 'express';
import multer from 'multer';
import path from 'path';
const filesRouter = express.Router();
import { singleFileUpload, multipleFilesUpload, uploadAny } from '../controllers/filesController.js';

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(process.cwd(), 'uploads'));
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    },
    limits: {
    fileSize: 10 * 1024 * 1024  // 5MB limit
  }
});

const upload = multer({ storage });

filesRouter.post(
    '/upload-single',
    upload.single('file'),
    singleFileUpload
);
filesRouter.post(
    '/upload-multiple',
    upload.array('files', 5), // Limit to 5 files
    multipleFilesUpload
);

filesRouter.post(
    '/upload-any',
    upload.any(),
    uploadAny
);
export default filesRouter;
