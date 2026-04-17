import express from 'express';
import { askCommonChatbot } from '../controllers/commonChatbotController.js';

const router = express.Router();

router.post('/', askCommonChatbot);

export default router;
