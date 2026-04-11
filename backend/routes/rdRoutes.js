import express from 'express';
import {
    getRDDecisions,
    saveRDDecision,
    getRDRecruitments,
    saveRDRecruitment,
    getPartnerships,
    updatePartnership
} from '../controllers/rdController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

// Decisions
router.route('/decisions')
    .get(protect, authorize('joueur', 'admin', 'super admin'), getRDDecisions)
    .post(protect, authorize('joueur'), saveRDDecision);

// Recruitment
router.route('/recruitment')
    .get(protect, authorize('joueur', 'admin', 'super admin'), getRDRecruitments)
    .post(protect, authorize('joueur'), saveRDRecruitment);

// Partnerships
router.route('/partnerships')
    .get(protect, authorize('joueur', 'admin', 'super admin'), getPartnerships)
    .put(protect, authorize('joueur'), updatePartnership);

export default router;
