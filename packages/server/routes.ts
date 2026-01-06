import { Router } from 'express';
import { chatController } from './controllers/chat.controllers';

const router = Router();

router.post('/chat', chatController.sendMessage);

export { router };
