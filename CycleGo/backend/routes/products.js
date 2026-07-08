import express from 'express';
import { getProducts, getProductById, getProductBySlug, getTrendingProducts, createProductReview } from '../controllers/productController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/trending', getTrendingProducts);
router.get('/slug/:slug', getProductBySlug);
router.get('/:id', getProductById);
router.post('/:id/reviews', protect, createProductReview);

export default router;
