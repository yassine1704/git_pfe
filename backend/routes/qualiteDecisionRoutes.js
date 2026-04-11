import express from 'express';
import { saveDecision, getDecisions } from '../controllers/qualiteDecisionController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

router.post('/save', protect, authorize('admin', 'super admin', 'super_admin', 'Directeur Qualité', 'joueur'), saveDecision);
router.get('/all', protect, getDecisions);

export default router;
