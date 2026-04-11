import express from 'express';
import { getAllFournisseurs, getAllFournisseursNationaux, getAllFournisseursLocaux, seedFournisseurs } from '../controllers/fournisseurController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

// GET: Récupérer tous les fournisseurs internationaux
router.get('/all', getAllFournisseurs);

// GET: Récupérer tous les fournisseurs nationaux
router.get('/national', getAllFournisseursNationaux);

// GET: Récupérer tous les fournisseurs locaux
router.get('/local', getAllFournisseursLocaux);

// POST: Seeder les fournisseurs (Admin seulement)
router.post('/seed', protect, authorize('admin', 'super admin', 'super_admin'), seedFournisseurs);

export default router;
