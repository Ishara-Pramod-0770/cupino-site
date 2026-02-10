import express from 'express';
import {
  createMessage,
  getAllMessages,
  getMessage,
  markAsRead,
  deleteMessage,
} from '../controllers/messageController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// Public route - anyone can send a message
router.post('/', createMessage);

// Admin routes
router.get('/', protect, adminOnly, getAllMessages);
router.get('/:id', protect, adminOnly, getMessage);
router.patch('/:id/read', protect, adminOnly, markAsRead);
router.delete('/:id', protect, adminOnly, deleteMessage);

export default router;
