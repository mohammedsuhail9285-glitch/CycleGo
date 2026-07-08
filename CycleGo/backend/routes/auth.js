import express from 'express';
import { body } from 'express-validator';
import { validateRequest } from '../middleware/validator.js';
import { registerUser, authUser, logoutUser, getUserProfile, updateUserProfile, updatePassword, getWishlist, toggleWishlist } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Please include a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  body('phone').optional().isMobilePhone('any').withMessage('Invalid phone number'),
  validateRequest
], registerUser);

router.post('/login', [
  body('email').isEmail().withMessage('Please include a valid email'),
  body('password').exists().withMessage('Password is required'),
  validateRequest
], authUser);

router.post('/logout', logoutUser);

router.route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);

router.put('/profile/password', [
  protect,
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters long'),
  validateRequest
], updatePassword);

router.route('/wishlist')
  .get(protect, getWishlist)
  .post(protect, toggleWishlist);

export default router;
