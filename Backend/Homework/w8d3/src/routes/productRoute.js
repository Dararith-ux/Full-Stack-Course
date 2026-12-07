import express from 'express';
import * as products from '../controller/productController.js';
import { listReviews, writeReview } from '../controller/reviewController.js';

const router = express.Router();
router.route('/').get(products.listProducts()).post(products.createProduct);
for (const mode of ['cursor', 'search', 'featured', 'sale']) {
  router.get('/' + mode, products.listProducts(mode));
}
router.get('/stats/summary', products.summary);
router.get('/stats/by-category', products.byCategory);
router.get('/stats/top-rated', products.topRated);
router.route('/:id/reviews').get(listReviews).post(writeReview);
router.route('/:id').get(products.getProductById).put(products.updateProduct).delete(products.deleteProduct);
export default router;
