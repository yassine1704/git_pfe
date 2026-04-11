import express from 'express';
import { protect, authorize } from '../middlewares/auth.js';
import {
    getRHInvestments,
    updateRHInvestment,
    getRHDecisions,
    saveRHDecision,
    getRHStats
} from '../controllers/rhController.js';

const router = express.Router();

// All routes are protected and available to admin, super admin, and the player
router.use(protect);
router.use(authorize('admin', 'super admin', 'super_admin', 'joueur'));

// RH Investments
router.get('/investments', getRHInvestments);
router.post('/investments', updateRHInvestment);

// RH Decisions
router.get('/decisions', getRHDecisions);
router.post('/decisions', saveRHDecision);

// RH Stats
router.get('/stats', getRHStats);

export default router;
