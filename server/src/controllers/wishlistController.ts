import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import Wishlist from '../models/Wishlist';

export const getWishlist = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user?.id }).populate('products');
    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user?.id, products: [] });
    }
    res.json(wishlist);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const addToWishlist = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { productId } = req.body;
    let wishlist = await Wishlist.findOne({ user: req.user?.id });

    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user?.id, products: [productId] });
    } else {
      if (wishlist.products.includes(productId)) {
        res.status(400).json({ message: 'Product already in wishlist' });
        return;
      }
      wishlist.products.push(productId);
      await wishlist.save();
    }

    await wishlist.populate('products');
    res.json(wishlist);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const removeFromWishlist = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user?.id });
    if (!wishlist) {
      res.status(404).json({ message: 'Wishlist not found' });
      return;
    }

    wishlist.products = wishlist.products.filter(
      (p) => p.toString() !== req.params.productId
    );
    await wishlist.save();
    await wishlist.populate('products');
    res.json(wishlist);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
