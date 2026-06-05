import OpenAI from 'openai';
import config from '../config';
import Product from '../models/Product';

const openai = new OpenAI({ apiKey: config.openaiApiKey });

export interface SearchQuery {
  query: string;
  limit?: number;
}

export const aiProductSearch = async (searchInput: SearchQuery) => {
  try {
    const filterResponse = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are a product search assistant for a fashion e-commerce platform. Extract structured search filters from the user's natural language query. Return a JSON object with these possible fields:
- category: string (e.g., "shirts", "pants", "dresses", "jackets", "shoes", "accessories")
- gender: string ("men", "women", "unisex")
- color: string
- priceMax: number
- priceMin: number
- brand: string
- occasion: string (e.g., "casual", "formal", "party", "interview", "college")
- material: string
- size: string

Only include fields that can be inferred from the query. Return ONLY the JSON object, no other text.`,
        },
        {
          role: 'user',
          content: searchInput.query,
        },
      ],
      max_tokens: 200,
      temperature: 0,
    });

    const filterText = filterResponse.choices[0]?.message?.content || '{}';
    const cleanFilterText = filterText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const filters = JSON.parse(cleanFilterText);

    const products = await searchProductsWithFilters(filters, searchInput.limit || 20);
    return { filters, products, aiProcessed: true };
  } catch (error) {
    console.error('AI Search Error:', error);
    return await fallbackTextSearch(searchInput.query, searchInput.limit || 20);
  }
};

async function searchProductsWithFilters(filters: Record<string, any>, limit: number) {
  const query: Record<string, any> = {};

  if (filters.category) {
    const categoryDoc = await (await import('../models/Category')).default.findOne({
      $or: [
        { name: { $regex: filters.category, $options: 'i' } },
        { slug: { $regex: filters.category, $options: 'i' } },
      ],
    });
    if (categoryDoc) {
      query.category = categoryDoc._id;
    }
  }

  if (filters.gender) {
    query.gender = { $in: [filters.gender, 'unisex'] };
  }

  if (filters.color) {
    query['colors.name'] = { $regex: filters.color, $options: 'i' };
  }

  if (filters.priceMax || filters.priceMin) {
    query.price = {};
    if (filters.priceMin) query.price.$gte = Number(filters.priceMin);
    if (filters.priceMax) query.price.$lte = Number(filters.priceMax);
  }

  if (filters.brand) {
    query.brand = { $regex: filters.brand, $options: 'i' };
  }

  if (filters.occasion) {
    query.occasion = { $regex: filters.occasion, $options: 'i' };
  }

  if (filters.material) {
    query.material = { $regex: filters.material, $options: 'i' };
  }

  return Product.find(Object.keys(query).length > 0 ? query : {}).limit(limit).populate('category');
}

async function fallbackTextSearch(query: string, limit: number) {
  const products = await Product.find(
    { $text: { $search: query } },
    { score: { $meta: 'textScore' } }
  )
    .sort({ score: { $meta: 'textScore' } })
    .limit(limit)
    .populate('category');

  if (products.length === 0) {
    const keywords = query.toLowerCase().split(' ');
    const allProducts = await Product.find({}).populate('category').limit(limit);
    const filtered = allProducts.filter((p: any) =>
      keywords.some(
        (kw) =>
          p.name?.toLowerCase().includes(kw) ||
          p.description?.toLowerCase().includes(kw) ||
          p.tags?.some((t: string) => t.toLowerCase().includes(kw)) ||
          p.brand?.toLowerCase().includes(kw)
      )
    );
    return { filters: { textSearch: query }, products: filtered, aiProcessed: false };
  }

  return { filters: { textSearch: query }, products, aiProcessed: false };
}
