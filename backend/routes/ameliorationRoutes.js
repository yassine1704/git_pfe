import express from 'express';
import { addAmelioration, getAllAmeliorations } from '../controllers/ameliorationController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

router.post('/add', protect, authorize('admin', 'super admin', 'super_admin', 'Directeur Qualité', 'Directeur Achat', 'Directeur Logistique', 'joueur'), addAmelioration);
router.get('/all', protect, getAllAmeliorations);

export default router;
