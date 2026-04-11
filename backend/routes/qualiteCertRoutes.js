import express from 'express';
import { addCertification, getAllCertifications } from '../controllers/qualiteCertificationController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

// POST: Add a certification
router.post('/add', protect, authorize('admin', 'super admin', 'super_admin', 'Directeur Qualité', 'joueur'), addCertification);

// GET: Get all certifications
router.get('/all', protect, getAllCertifications);

export default router;
