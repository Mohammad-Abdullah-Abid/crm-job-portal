import express from 'express';
import {
  getDeals,
  getDeal,
  createDeal,
  updateDeal,
  updateDealStage,
  deleteDeal,
} from '../controllers/dealController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/').get(protect, getDeals).post(protect, createDeal);
router.patch('/:id/stage', protect, updateDealStage);
router
  .route('/:id')
  .get(protect, getDeal)
  .put(protect, updateDeal)
  .delete(protect, deleteDeal);

export default router;


