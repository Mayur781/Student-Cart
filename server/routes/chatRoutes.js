import express from 'express';
import {
  createChat,
  getMyChats,
  getMessages,
  sendMessage,
} from '../controllers/chatController.js';
import protect from '../middleware/auth.js';

const router = express.Router();

router.use(protect); // All chat routes require authentication

router.post('/', createChat);
router.get('/', getMyChats);
router.get('/:chatId/messages', getMessages);
router.post('/:chatId/messages', sendMessage);

export default router;
