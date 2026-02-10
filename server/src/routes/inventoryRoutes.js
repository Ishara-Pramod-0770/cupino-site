import express from 'express';
import {
  createInventoryItem,
  getAllInventory,
  getInventoryItem,
  updateInventoryItem,
  updateStock,
  deleteInventoryItem,
  getInventoryStats,
} from '../controllers/inventoryController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// All routes require admin authentication
router.use(protect, adminOnly);

router.get('/stats', getInventoryStats);
router.route('/').get(getAllInventory).post(createInventoryItem);
router.route('/:id').get(getInventoryItem).put(updateInventoryItem).delete(deleteInventoryItem);
router.patch('/:id/stock', updateStock);

export default router;
