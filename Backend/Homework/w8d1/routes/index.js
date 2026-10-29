import express from 'express';
import productRouter from './productRouter.js';
import categoryRouter from './categoryRouter.js';
const router = express.Router();

router.use('/products', productRouter);
router.use('/categories', categoryRouter);

export default router;