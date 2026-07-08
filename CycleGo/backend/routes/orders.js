import express from 'express';
import { body } from 'express-validator';
import { validateRequest } from '../middleware/validator.js';
import { addOrderItems, getMyOrders, getOrderById, initiatePayment } from '../controllers/orderController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', [
  protect,
  body('orderItems').isArray({ min: 1 }).withMessage('No order items'),
  body('shippingAddress').isObject().withMessage('Shipping address is required'),
  body('paymentMethod').notEmpty().withMessage('Payment method is required'),
  validateRequest
], addOrderItems);

router.post('/payment/initiate', protect, initiatePayment);
router.get('/myorders', protect, getMyOrders);
router.get('/:id', protect, getOrderById);

export default router;
