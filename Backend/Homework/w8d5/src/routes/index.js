import express from 'express';
import uploadRouter from './uploadRoute.js';
const router = express.Router();

router.use('/upload', uploadRouter);


export default router;