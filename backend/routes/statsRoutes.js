import express from 'express';
import { getDashboardStats, getFinancialStats, getBankingStats, getDetailedFinancials } from '../controllers/statsController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

router.get('/dashboard', protect, getDashboardStats);
router.get('/financial', protect, getFinancialStats);
router.get('/banking', protect, getBankingStats);
router.get('/detailed', protect, getDetailedFinancials);

export default router;
