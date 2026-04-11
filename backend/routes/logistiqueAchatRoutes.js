import express from 'express';
import { addAchat, getAllAchats } from '../controllers/logistiqueAchatController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

router.post('/add', protect, authorize('admin', 'super admin', 'super_admin', 'Directeur Logistique', 'Directeur Achat', 'Directeur Qualité', 'joueur'), addAchat);
router.get('/all', protect, getAllAchats);

export default router;
