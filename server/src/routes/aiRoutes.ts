import { Router, RequestHandler } from 'express';
import {
  fashionStylist, smartSearch, chatWithAssistant,
  getChatSessions, getChatSession, getRecommendations,
} from '../controllers/aiController';
import { protect } from '../middleware/auth';

const router = Router();

router.post('/stylist', fashionStylist as RequestHandler);
router.post('/search', smartSearch as RequestHandler);
router.post('/chat', protect as RequestHandler, chatWithAssistant as RequestHandler);
router.get('/chat/sessions', protect as RequestHandler, getChatSessions as RequestHandler);
router.get('/chat/:sessionId', protect as RequestHandler, getChatSession as RequestHandler);
router.get('/recommendations', protect as RequestHandler, getRecommendations as RequestHandler);

export default router;
