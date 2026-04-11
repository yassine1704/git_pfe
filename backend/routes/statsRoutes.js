import express from 'express';
import { getDashboardStats, getFinancialStats } from '../controllers/statsController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

// Publicly accessible if needed, but usually protected for the logged-in player
router.get('/dashboard', protect, getDashboardStats);
router.get('/financial', protect, getFinancialStats);

export default router;
