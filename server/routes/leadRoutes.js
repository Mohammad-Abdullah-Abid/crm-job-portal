import express from 'express';
import {
  getLeads,
  getLead,
  createLead,
  updateLead,
  deleteLead,
  getLeadStats,
} from '../controllers/leadController.js';
import { convertLead } from '../controllers/leadConversionController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/').get(protect, getLeads).post(protect, createLead);
router.route('/stats').get(protect, getLeadStats);
router.post('/:id/convert', protect, convertLead);
router
  .route('/:id')
  .get(protect, getLead)
  .put(protect, updateLead)
  .delete(protect, deleteLead);

export default router;

