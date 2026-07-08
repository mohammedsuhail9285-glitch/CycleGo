import express from 'express';
import { getDashboardStats, getOrders, updateOrderStatus, createProduct, updateProduct, deleteProduct } from '../controllers/adminController.js';
import { protect } from '../middleware/auth.js';
import { admin } from '../middleware/admin.js';

const router = express.Router();

router.get('/stats', protect, admin, getDashboardStats);
router.get('/orders', protect, admin, getOrders);
router.put('/orders/:id/status', protect, admin, updateOrderStatus);

router.post('/products', protect, admin, createProduct);
router.route('/products/:id')
  .put(protect, admin, updateProduct)
  .delete(protect, admin, deleteProduct);

export default router;
