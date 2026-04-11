import express from 'express';
import { createAssurance, getAllAssurances, getCatalogueAssurances, getCatalogueLogiciels } from '../controllers/assuranceController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

router.post('/add', protect, authorize('admin', 'super admin', 'super_admin', 'Directeur Achat', 'Directeur Qualité', 'Directeur Logistique', 'joueur'), createAssurance);
router.get('/all', protect, getAllAssurances);

// Nouvelles routes pour les catalogues de la BD
router.get('/catalogue/assurances', protect, getCatalogueAssurances);
router.get('/catalogue/logiciels', protect, getCatalogueLogiciels);


export default router;
