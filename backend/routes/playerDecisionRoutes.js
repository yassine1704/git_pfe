import express from 'express';
import { getPlayerDecisions, updatePlayerDecisions } from '../controllers/playerDecisionController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', protect, authorize('joueur'), getPlayerDecisions);
router.put('/', protect, authorize('joueur'), updatePlayerDecisions);

export default router;
