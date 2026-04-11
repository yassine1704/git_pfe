import express from 'express';
import { addInfrastructureDecision, getAllDecisions, getCatalogueInfrastructures } from '../controllers/logistiqueInfraController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

router.post('/add', protect, authorize('admin', 'super admin', 'super_admin', 'Directeur Logistique', 'Directeur Achat', 'Directeur Qualité', 'joueur'), addInfrastructureDecision);
router.get('/all', protect, getAllDecisions);
router.get('/catalogue', protect, getCatalogueInfrastructures);

export default router;
