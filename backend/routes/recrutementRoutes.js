import express from 'express';
import { createBesoin, getAllBesoins } from '../controllers/recrutementController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

router.post('/add', protect, authorize('admin', 'super admin', 'super_admin', 'Directeur Achat', 'Directeur Qualité', 'Directeur Logistique', 'joueur'), createBesoin);
router.get('/all', protect, getAllBesoins);

export default router;
