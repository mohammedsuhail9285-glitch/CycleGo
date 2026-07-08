import express from 'express';
import { createServiceBooking, getMyServiceBookings } from '../controllers/serviceController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .post(protect, createServiceBooking)
  .get(protect, getMyServiceBookings);

export default router;
