import express from 'express';
import { confirmReception, getPendingLogistique, getCompletedOrders } from '../controllers/logistiqueController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

// PUT: Confirm reception (Protected - Admin or Logistique)
router.put('/confirm/:id', protect, authorize('admin', 'super admin', 'super_admin', 'Directeur Logistique', 'Directeur Achat', 'Directeur Qualité', 'joueur'), confirmReception);

// GET: Get pending logistics (Protected - Authenticated users)
router.get('/pending', protect, getPendingLogistique);

// GET: Get completed orders (Protected - Authenticated users)
router.get('/completed', protect, getCompletedOrders);

export default router;
