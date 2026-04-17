import express from 'express';
const router = express.Router();
import { askChatbot } from '../faqBanque/Chatbot.js';

router.post('/', askChatbot);

export default router;
