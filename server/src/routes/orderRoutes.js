import express from 'express';
import {
  createOrder,
  getMyOrders,
  getAllOrders,
  getOrder,
  updateOrder,
  deleteOrder,
  updateOrderStatus,
  getOrderStats,
} from '../controllers/orderController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// Customer routes
router.post('/', protect, createOrder);
router.get('/my-orders', protect, getMyOrders);
router.put('/:id', protect, updateOrder);
router.delete('/:id', protect, deleteOrder);

// Admin routes
router.get('/stats', protect, adminOnly, getOrderStats);
router.get('/', protect, adminOnly, getAllOrders);
router.patch('/:id/status', protect, adminOnly, updateOrderStatus);

// Shared route (customer can view own, admin can view any)
router.get('/:id', protect, getOrder);

export default router;
