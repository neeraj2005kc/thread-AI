import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import Order from '../models/Order';
import Product from '../models/Product';
import Coupon from '../models/Coupon';

export const createOrder = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { orderItems, shippingAddress, paymentMethod, couponCode } = req.body;

    if (!orderItems || orderItems.length === 0) {
      res.status(400).json({ message: 'No order items' });
      return;
    }

    let itemsPrice = 0;
    for (const item of orderItems) {
      const product = await Product.findById(item.product);
      if (!product) {
        res.status(404).json({ message: `Product ${item.product} not found` });
        return;
      }
      if (product.stock < item.quantity) {
        res.status(400).json({ message: `${product.name} is out of stock` });
        return;
      }
      itemsPrice += (product.discountPrice || product.price) * item.quantity;
    }

    let discount = 0;
    if (couponCode) {
      const coupon = await Coupon.findOne({ code: couponCode.toUpperCase(), isActive: true });
      if (coupon && coupon.expiresAt > new Date() && coupon.usedCount < coupon.usageLimit) {
        if (itemsPrice >= coupon.minOrderAmount) {
          if (coupon.discountType === 'percentage') {
            discount = Math.min((itemsPrice * coupon.discountValue) / 100, coupon.maxDiscount || Infinity);
          } else {
            discount = coupon.discountValue;
          }
          coupon.usedCount += 1;
          await coupon.save();
        }
      }
    }

    const shippingPrice = itemsPrice > 999 ? 0 : 99;
    const totalPrice = itemsPrice - discount + shippingPrice;

    const order = await Order.create({
      user: req.user?.id,
      orderItems,
      shippingAddress,
      paymentMethod: paymentMethod || 'mock',
      itemsPrice,
      shippingPrice,
      discount,
      totalPrice,
      couponCode,
      isPaid: true,
      paidAt: new Date(),
    });

    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getOrders = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const total = await Order.countDocuments({ user: req.user?.id });
    const orders = await Order.find({ user: req.user?.id })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({ orders, total, pages: Math.ceil(total / limit), page });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getOrder = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user?.id });
    if (!order) {
      res.status(404).json({ message: 'Order not found' });
      return;
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getAllOrders = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const status = req.query.status as string;

    const query: any = {};
    if (status) query.status = status;

    const total = await Order.countDocuments(query);
    const orders = await Order.find(query)
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({ orders, total, pages: Math.ceil(total / limit), page });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateOrderStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status, trackingNumber } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {
        status,
        ...(trackingNumber && { trackingNumber }),
        ...(status === 'delivered' && { isDelivered: true, deliveredAt: new Date() }),
      },
      { new: true }
    );
    if (!order) {
      res.status(404).json({ message: 'Order not found' });
      return;
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const validateCoupon = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { code, orderAmount } = req.body;
    const coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });

    if (!coupon) {
      res.status(404).json({ message: 'Invalid coupon code', valid: false });
      return;
    }

    if (coupon.expiresAt < new Date()) {
      res.status(400).json({ message: 'Coupon has expired', valid: false });
      return;
    }

    if (coupon.usedCount >= coupon.usageLimit) {
      res.status(400).json({ message: 'Coupon usage limit reached', valid: false });
      return;
    }

    if (orderAmount < coupon.minOrderAmount) {
      res.status(400).json({
        message: `Minimum order amount of ₹${coupon.minOrderAmount} required`,
        valid: false,
      });
      return;
    }

    let discount = 0;
    if (coupon.discountType === 'percentage') {
      discount = Math.min((orderAmount * coupon.discountValue) / 100, coupon.maxDiscount || Infinity);
    } else {
      discount = coupon.discountValue;
    }

    res.json({
      valid: true,
      discount,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      code: coupon.code,
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
