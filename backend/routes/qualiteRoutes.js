import express from 'express';
import { validateQualite, rejectQualite, getPendingQualite } from '../controllers/qualiteController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

// PUT: Validate quality (Protected - Admin or Qualité)
router.put('/validate/:id', protect, authorize('admin', 'super admin', 'super_admin', 'Directeur Qualité', 'Directeur Achat', 'Directeur Logistique', 'joueur'), validateQualite);

// PUT: Reject quality (Protected - Admin or Qualité)
router.put('/reject/:id', protect, authorize('admin', 'super admin', 'super_admin', 'Directeur Qualité', 'Directeur Achat', 'Directeur Logistique', 'joueur'), rejectQualite);

// GET: Get pending quality checks (Protected - Authenticated users)
router.get('/pending', protect, getPendingQualite);

export default router;
