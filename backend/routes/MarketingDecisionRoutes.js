import express from 'express';
import * as marketingDecisionController from '../controllers/MarketingDecisionController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

// Create or update decision
router.post('/', protect, authorize('joueur'), marketingDecisionController.createOrUpdateDecision);

// Get all decisions with filters
router.get('/', marketingDecisionController.getDecisions);

// Get single decision
router.get('/:id', marketingDecisionController.getDecision);

// Get decision by user and round
router.get('/user/:userId/round/:roundId', marketingDecisionController.getDecisionByUserAndRound);

// Update decision status
router.patch('/status', protect, authorize('joueur'), marketingDecisionController.updateStatus);

// Delete decision
router.delete('/:id', marketingDecisionController.deleteDecision);

// Get decision statistics
router.get('/stats/:gameId', marketingDecisionController.getDecisionStats);

// Recalculate KPIs
router.post('/:id/recalculate-kpis', marketingDecisionController.recalculateKPIs);

export default router;