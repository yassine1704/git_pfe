import express from 'express';
import { addLivraison, getAllLivraisons } from '../controllers/logistiqueLivraisonController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

router.post('/add', protect, authorize('admin', 'super admin', 'super_admin', 'Directeur Logistique', 'Directeur Achat', 'Directeur Qualité', 'joueur'), addLivraison);
router.get('/all', protect, getAllLivraisons);

export default router;
