import express from 'express';
import * as achatController from '../controllers/achatController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

// ============================================
// Routes للـ Achat
// ============================================

// POST: Create new order (Protégé)
router.post('/create', protect, authorize('admin', 'super admin', 'super_admin', 'Directeur Achat', 'joueur'), achatController.createOrder);

// PUT: Confirm achat (Protégé - Admin ou Achat)
router.put('/confirm/:id', protect, authorize('admin', 'super admin', 'super_admin', 'Directeur Achat', 'Directeur Qualité', 'Directeur Logistique', 'joueur'), achatController.confirmAchat);

// GET: Get all orders (Public - Pour le Dashboard)
router.get('/orders', achatController.getAllOrders);

// GET: Get order by ID (Protégé - Tous les rôles authentifiés)
router.get('/order/:id', protect, achatController.getOrderById);

// GET: Get orders by status (Protégé - Tous les rôles authentifiés)
router.get('/status/:status', protect, achatController.getOrdersByStatus);

export default router;
