import express from 'express';
import {
  getActivities,
  getActivity,
  createActivity,
  updateActivity,
  deleteActivity,
} from '../controllers/activityController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/').get(protect, getActivities).post(protect, createActivity);
router
  .route('/:id')
  .get(protect, getActivity)
  .put(protect, updateActivity)
  .delete(protect, deleteActivity);

export default router;


