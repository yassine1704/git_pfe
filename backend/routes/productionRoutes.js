import express from 'express';
import { getProductionStats, getProductionHistory } from '../controllers/productionController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

router.get('/stats', protect, authorize('joueur'), getProductionStats);
router.get('/history', protect, authorize('joueur'), getProductionHistory);

export default router;
