import express from 'express';
import { askChatbot } from '../faqMarketing/Chatbot.js';

const router = express.Router();

router.post('/', askChatbot);

export default router;