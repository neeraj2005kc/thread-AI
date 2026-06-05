import OpenAI from 'openai';
import config from '../config';
import Product from '../models/Product';
import ChatHistory from '../models/ChatHistory';

const openai = new OpenAI({ apiKey: config.openaiApiKey });

const SYSTEM_PROMPT = `You are ThreadVerse AI, a friendly and knowledgeable fashion shopping assistant. You help users with:
- Product recommendations and questions
- Fashion advice and styling tips
- Size and fit guidance
- Outfit coordination
- Trend information
- Order and shopping assistance

Keep responses concise, helpful, and fashion-focused. When mentioning specific products, reference them by name. Be warm and professional. If asked about non-fashion topics, politely redirect to fashion and shopping.`;

export const processChatMessage = async (
  userId: string,
  sessionId: string,
  userMessage: string
): Promise<string> => {
  try {
    let chatHistory = await ChatHistory.findOne({ user: userId, sessionId });

    if (!chatHistory) {
      chatHistory = await ChatHistory.create({
        user: userId,
        sessionId,
        messages: [],
      });
    }

    chatHistory.messages.push({
      role: 'user',
      content: userMessage,
      timestamp: new Date(),
    });

    const relevantProducts = await findRelevantProducts(userMessage);
    const productsContext = relevantProducts.length > 0
      ? `\n\nRelevant products from our store:\n${relevantProducts.map((p: any) => `- ${p.name} by ${p.brand}, ₹${p.discountPrice || p.price}${p.shortDescription ? ` - ${p.shortDescription}` : ''}`).join('\n')}`
      : '';

    const conversationHistory = chatHistory.messages.slice(-10).map((msg) => ({
      role: msg.role as 'user' | 'assistant',
      content: msg.content,
    }));

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT + productsContext },
        ...conversationHistory,
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const assistantMessage = response.choices[0]?.message?.content || 'I apologize, I could not process your request. Please try again.';

    chatHistory.messages.push({
      role: 'assistant',
      content: assistantMessage,
      timestamp: new Date(),
    });

    await chatHistory.save();
    return assistantMessage;
  } catch (error) {
    console.error('Chatbot Error:', error);
    return getFallbackChatResponse(userMessage);
  }
};

async function findRelevantProducts(query: string) {
  try {
    const products = await Product.find(
      { $text: { $search: query } },
      { score: { $meta: 'textScore' } }
    )
      .sort({ score: { $meta: 'textScore' } })
      .limit(5);

    if (products.length === 0) {
      const keywords = query.toLowerCase().split(' ').filter(w => w.length > 3);
      if (keywords.length > 0) {
        return await Product.find({
          $or: keywords.map(kw => ({
            $or: [
              { name: { $regex: kw, $options: 'i' } },
              { tags: { $regex: kw, $options: 'i' } },
              { brand: { $regex: kw, $options: 'i' } },
            ],
          })),
        }).limit(5);
      }
    }
    return products;
  } catch {
    return [];
  }
}

function getFallbackChatResponse(message: string): string {
  const lower = message.toLowerCase();

  if (lower.includes('return') || lower.includes('refund')) {
    return 'We offer a 30-day return policy on all unworn items with tags attached. Returns are free for orders above ₹999. Would you like me to help you initiate a return?';
  }
  if (lower.includes('size') || lower.includes('fit')) {
    return 'For the best fit, we recommend checking our size guide on each product page. When in doubt, going one size up is usually safer for a relaxed fit. What specific product are you looking at?';
  }
  if (lower.includes('discount') || lower.includes('sale') || lower.includes('coupon')) {
    return 'We regularly run seasonal sales and offer exclusive coupons to our newsletter subscribers! Check our homepage for current offers. You can also use coupon codes at checkout for additional discounts.';
  }
  if (lower.includes('ship') || lower.includes('delivery')) {
    return 'We offer free shipping on orders above ₹999. Standard delivery takes 3-5 business days, and express delivery is available for ₹149 with 1-2 day delivery. Would you like to know more?';
  }
  if (lower.includes('recommend') || lower.includes('suggest')) {
    return 'I would love to help you find something! Could you tell me the occasion, your preferred style, and your budget? I can suggest some great options from our collection.';
  }

  return 'Thank you for reaching out! I can help you with product recommendations, styling advice, sizing guidance, and order information. What would you like to know about?';
}

export const getChatHistory = async (userId: string, sessionId: string) => {
  return ChatHistory.findOne({ user: userId, sessionId });
};

export const getUserChatSessions = async (userId: string) => {
  return ChatHistory.find({ user: userId }).sort({ updatedAt: -1 }).select('sessionId updatedAt isActive');
};
