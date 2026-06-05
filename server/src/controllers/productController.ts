import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import Product from '../models/Product';
import Category from '../models/Category';

export const getProducts = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 12;
    const category = req.query.category as string;
    const gender = req.query.gender as string;
    const minPrice = req.query.minPrice as string;
    const maxPrice = req.query.maxPrice as string;
    const sort = req.query.sort as string;
    const search = req.query.search as string;
    const featured = req.query.featured as string;
    const trending = req.query.trending as string;
    const occasion = req.query.occasion as string;
    const brand = req.query.brand as string;

    const query: any = {};

    if (category) {
      const catDoc = await Category.findOne({
        $or: [{ slug: category }, { name: { $regex: category, $options: 'i' } }],
      });
      if (catDoc) query.category = catDoc._id;
    }

    if (gender && gender !== 'all') {
      query.gender = { $in: [gender, 'unisex'] };
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (search) {
      query.$text = { $search: search };
    }

    if (featured === 'true') query.isFeatured = true;
    if (trending === 'true') query.isTrending = true;
    if (occasion) query.occasion = { $regex: occasion, $options: 'i' };
    if (brand) query.brand = { $regex: brand, $options: 'i' };

    let sortOption: any = { createdAt: -1 };
    if (sort === 'price_asc') sortOption = { price: 1 };
    else if (sort === 'price_desc') sortOption = { price: -1 };
    else if (sort === 'rating') sortOption = { rating: -1 };
    else if (sort === 'newest') sortOption = { createdAt: -1 };
    else if (sort === 'popular') sortOption = { numReviews: -1 };

    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .populate('category')
      .sort(sortOption)
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({ products, total, pages: Math.ceil(total / limit), page });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getProduct = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const product = await Product.findOne({
      $or: [{ _id: req.params.id }, { slug: req.params.id }],
    }).populate('category');

    if (!product) {
      res.status(404).json({ message: 'Product not found' });
      return;
    }

    if (req.user) {
      const User = (await import('../models/User')).default;
      await User.findByIdAndUpdate(req.user.id, {
        $addToSet: { viewHistory: product._id },
      });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createProduct = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateProduct = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) {
      res.status(404).json({ message: 'Product not found' });
      return;
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const deleteProduct = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      res.status(404).json({ message: 'Product not found' });
      return;
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getFeaturedProducts = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const products = await Product.find({ isFeatured: true }).populate('category').limit(8);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getTrendingProducts = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const products = await Product.find({ isTrending: true }).populate('category').limit(8);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getRelatedProducts = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404).json({ message: 'Product not found' });
      return;
    }

    const related = await Product.find({
      _id: { $ne: product._id },
      $or: [
        { category: product.category },
        { tags: { $in: product.tags } },
        { brand: product.brand },
      ],
    })
      .populate('category')
      .limit(4);

    res.json(related);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getCategories = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const categories = await Category.find({ isActive: true }).sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createCategory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const category = await Category.create(req.body);
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
