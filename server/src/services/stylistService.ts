import OpenAI from 'openai';
import config from '../config';

const openai = new OpenAI({ apiKey: config.openaiApiKey });

export interface StylistInput {
  gender: string;
  age: number;
  occasion: string;
  budget: string;
  preferredStyle?: string;
}

export const getFashionStylingAdvice = async (input: StylistInput): Promise<string> => {
  const prompt = `You are a professional AI fashion stylist for ThreadVerse AI, a premium fashion e-commerce platform.

User Profile:
- Gender: ${input.gender}
- Age: ${input.age}
- Occasion: ${input.occasion}
- Budget: ${input.budget}
${input.preferredStyle ? `- Preferred Style: ${input.preferredStyle}` : ''}

Provide a detailed fashion recommendation including:
1. A complete outfit suggestion (top, bottom, footwear, accessories)
2. Color palette recommendation
3. Styling tips specific to the occasion
4. Budget-friendly alternatives
5. Do's and Don'ts for this look

Format your response in a clean, structured way with clear sections. Be specific and practical.`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are a professional fashion stylist AI assistant. Provide detailed, practical, and stylish fashion advice.' },
        { role: 'user', content: prompt },
      ],
      max_tokens: 1000,
      temperature: 0.7,
    });
    return response.choices[0]?.message?.content || 'Unable to generate styling advice.';
  } catch (error) {
    console.error('OpenAI Stylist Error:', error);
    return getFallbackStylingAdvice(input);
  }
};

function getFallbackStylingAdvice(input: StylistInput): string {
  const outfitMap: Record<string, string> = {
    casual: `**Casual Outfit for ${input.gender === 'male' ? 'Him' : 'Her'}**

🧥 **Top**: ${input.gender === 'male' ? 'Classic crew neck t-shirt in navy or white' : 'Relaxed fit crop top or oversized tee in pastel shades'}
👖 **Bottom**: ${input.gender === 'male' ? 'Slim-fit chinos or well-fitted jeans' : 'High-waisted wide-leg jeans or linen pants'}
👟 **Footwear**: ${input.gender === 'male' ? 'White sneakers or casual loafers' : 'Platform sneakers or strappy sandals'}
⌚ **Accessories**: Minimalist watch, leather belt

💡 **Style Tips**: Keep colors coordinated. Navy, white, and beige work well together. Avoid more than 3 colors.`,

    formal: `**Formal Outfit for ${input.gender === 'male' ? 'Him' : 'Her'}**

🤵 **Top**: ${input.gender === 'male' ? 'Crisp white dress shirt with tailored blazer' : 'Structured blazer over silk blouse'}
👔 **Bottom**: ${input.gender === 'male' ? 'Tailored dress trousers in charcoal or navy' : 'Pencil skirt or tailored trousers'}
👞 **Footwear**: ${input.gender === 'male' ? 'Oxford shoes in black or dark brown' : 'Classic pumps in neutral tones'}
💎 **Accessories**: ${input.gender === 'male' ? ' silk tie, pocket square, leather watch' : 'Pearl earrings, clutch bag, delicate necklace'}

💡 **Style Tips**: Fit is everything. Invest in tailoring. Stick to neutral tones for a timeless look.`,

    party: `**Party Outfit for ${input.gender === 'male' ? 'Him' : 'Her'}**

✨ **Top**: ${input.gender === 'male' ? 'Statement shirt with subtle sheen or pattern' : 'Sequin top or satin camisole'}
👖 **Bottom**: ${input.gender === 'male' ? 'Dark slim-fit jeans or tailored trousers' : 'Leather skirt or coated jeans'}
👠 **Footwear**: ${input.gender === 'male' ? 'Chelsea boots or monk straps' : 'Strappy heels or embellished flats'}
🎁 **Accessories**: ${input.gender === 'male' ? 'Statement watch, chain bracelet' : 'Clutch, statement earrings, layered bracelets'}

💡 **Style Tips**: One statement piece per outfit. Balance shine with matte textures.`,

    interview: `**Interview Outfit for ${input.gender === 'male' ? 'Him' : 'Her'}**

💼 **Top**: ${input.gender === 'male' ? 'White or light blue dress shirt with navy blazer' : 'Tailored blazer with conservative blouse'}
👔 **Bottom**: ${input.gender === 'male' ? 'Well-pressed dress trousers in navy or grey' : 'Knee-length skirt or tailored trousers'}
👞 **Footwear**: ${input.gender === 'male' ? 'Polished oxford or derby shoes' : 'Closed-toe pumps in neutral color'}
📋 **Accessories**: ${input.gender === 'male' ? 'Leather briefcase, minimal watch' : 'Structured tote, minimal jewelry'}

💡 **Style Tips**: Dress one level above the company culture. Grooming matters as much as the outfit.`,
  };

  const occasionKey = Object.keys(outfitMap).find(key =>
    input.occasion.toLowerCase().includes(key)
  ) || 'casual';

  return outfitMap[occasionKey] + `\n\n💰 **Budget Note**: With a budget of ${input.budget}, prioritize fit and fabric quality over brand names.`;
}
