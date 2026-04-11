import express from 'express';
import { getMembers, createMember } from '../controllers/memberController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

router.route('/')
    .get(protect, getMembers)
    .post(protect, createMember);

export default router;
