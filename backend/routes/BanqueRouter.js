import express from 'express';
const router = express.Router();
import {
  createBanque,
  getAllBanques,
  getBanqueById,
  updateBanque,
  deleteBanque
} from '../controllers/BanqueController.js';


router.post('/', createBanque);
router.get('/', getAllBanques);
router.get('/:id', getBanqueById);
router.put('/:id', updateBanque);
router.delete('/:id', deleteBanque);

export default router;
