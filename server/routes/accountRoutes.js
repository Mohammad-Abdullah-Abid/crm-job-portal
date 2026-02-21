import express from 'express';
import {
  getAccounts,
  getAccount,
  createAccount,
  updateAccount,
  deleteAccount,
} from '../controllers/accountController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/').get(protect, getAccounts).post(protect, createAccount);
router
  .route('/:id')
  .get(protect, getAccount)
  .put(protect, updateAccount)
  .delete(protect, deleteAccount);

export default router;


