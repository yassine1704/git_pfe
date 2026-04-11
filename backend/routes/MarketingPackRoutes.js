import express from 'express';
import { getMarketingPacks, createMarketingPack } from '../controllers/marketingPackController.js';

const router = express.Router();

router.get('/', getMarketingPacks);
router.post('/', createMarketingPack);

export default router;
