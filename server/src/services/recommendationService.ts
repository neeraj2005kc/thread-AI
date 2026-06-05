import Product from '../models/Product';
import Wishlist from '../models/Wishlist';
import Recommendation from '../models/Recommendation';
import { AuthRequest } from '../middleware/auth';

export const generateRecommendations = async (userId: string) => {
  try {
    const wishlist = await Wishlist.findOne({ user: userId });
    const wishlistProducts = wishlist ? await Product.find({ _id: { $in: wishlist.products } }) : [];

    const user = await (await import('../models/User')).default.findById(userId);
    const viewHistory = user?.viewHistory || [];
    const viewedProducts = await Product.find({ _id: { $in: viewHistory } }).limit(10);

    const allInteracted = [...wishlistProducts, ...viewedProducts];
    const categories = [...new Set(allInteracted.map((p: any) => p.category?.toString()))];
    const tags = [...new Set(allInteracted.flatMap((p: any) => p.tags || []))];
    const brands = [...new Set(allInteracted.map((p: any) => p.brand))];
    const occasions = [...new Set(allInteracted.flatMap((p: any) => p.occasion || []))];

    const excludeIds = [
      ...(wishlist?.products || []).map((id: any) => id.toString()),
      ...viewHistory.map((id: any) => id.toString()),
    ];

    const similarProducts = await Product.find({
      $and: [
        { _id: { $nin: excludeIds } },
        {
          $or: [
            ...(categories.length > 0 ? [{ category: { $in: categories } }] : []),
            ...(tags.length > 0 ? [{ tags: { $in: tags } }] : []),
            ...(brands.length > 0 ? [{ brand: { $in: brands } }] : []),
            ...(occasions.length > 0 ? [{ occasion: { $in: occasions } }] : []),
          ],
        },
      ],
    }).limit(10);

    const trendingProducts = await Product.find({ isTrending: true, _id: { $nin: excludeIds } }).limit(5);

    const wishlistRec = similarProducts.slice(0, 5);
    const trendingRec = trendingProducts;

    await Recommendation.deleteMany({ user: userId });

    if (wishlistRec.length > 0) {
      await Recommendation.create({
        user: userId,
        products: wishlistRec.map((p) => p._id),
        reason: 'Based on your browsing history and wishlist',
        type: 'wishlist',
      });
    }

    if (trendingRec.length > 0) {
      await Recommendation.create({
        user: userId,
        products: trendingRec.map((p) => p._id),
        reason: 'Trending items you might like',
        type: 'trending',
      });
    }

    return {
      basedOnHistory: wishlistRec,
      trending: trendingRec,
    };
  } catch (error) {
    console.error('Recommendation Error:', error);
    const trendingProducts = await Product.find({ isTrending: true }).limit(10);
    return { basedOnHistory: [], trending: trendingProducts };
  }
};

export const getRecommendationsForUser = async (userId: string) => {
  const recommendations = await Recommendation.find({ user: userId, isActive: true })
    .populate('products')
    .sort({ createdAt: -1 });

  if (recommendations.length === 0) {
    return generateRecommendations(userId);
  }

  return {
    basedOnHistory: recommendations.find((r) => r.type === 'wishlist' || r.type === 'history')?.products || [],
    trending: recommendations.find((r) => r.type === 'trending')?.products || [],
  };
};
