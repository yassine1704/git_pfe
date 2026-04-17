import express from 'express';
import { askBourseChatbot } from '../faqBourse/Chatbot.js';

const router = express.Router();

router.post('/', askBourseChatbot);

export default router;
