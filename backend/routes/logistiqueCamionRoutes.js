import express from 'express';
import { getAllCamions, seedCamions } from '../controllers/logistiqueCamionController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

// Route pour récupérer tous les camions
router.get('/all', protect, getAllCamions);

// Route temporaire pour seeding
router.post('/seed', protect, authorize('admin', 'super admin', 'joueur'), seedCamions);

export default router;
