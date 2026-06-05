import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { getFashionStylingAdvice, StylistInput } from '../services/stylistService';
import { aiProductSearch } from '../services/searchService';
import { processChatMessage, getChatHistory, getUserChatSessions } from '../services/chatbotService';
import { getRecommendationsForUser } from '../services/recommendationService';

export const fashionStylist = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { gender, age, occasion, budget, preferredStyle } = req.body;
    const input: StylistInput = { gender, age, occasion, budget, preferredStyle };
    const advice = await getFashionStylingAdvice(input);
    res.json({ advice });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const smartSearch = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { query, limit } = req.body;
    const results = await aiProductSearch({ query, limit });
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const chatWithAssistant = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { message, sessionId } = req.body;
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Not authorized' });
      return;
    }
    const response = await processChatMessage(userId, sessionId, message);
    res.json({ response });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getChatSessions = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const sessions = await getUserChatSessions(req.user?.id!);
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getChatSession = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const chat = await getChatHistory(req.user?.id!, req.params.sessionId);
    if (!chat) {
      res.status(404).json({ message: 'Chat session not found' });
      return;
    }
    res.json(chat);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getRecommendations = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const recommendations = await getRecommendationsForUser(req.user?.id!);
    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
