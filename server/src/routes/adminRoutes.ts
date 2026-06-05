import { Router, RequestHandler } from 'express';
import {
  getDashboardStats, getRevenueChart, getOrdersChart,
  getTopProducts, getCustomerGrowth,
} from '../controllers/adminController';
import { protect, adminOnly } from '../middleware/auth';

const router = Router();

const authAdmin = [protect, adminOnly] as RequestHandler[];

router.get('/stats', ...authAdmin, getDashboardStats as RequestHandler);
router.get('/revenue', ...authAdmin, getRevenueChart as RequestHandler);
router.get('/orders-chart', ...authAdmin, getOrdersChart as RequestHandler);
router.get('/top-products', ...authAdmin, getTopProducts as RequestHandler);
router.get('/customer-growth', ...authAdmin, getCustomerGrowth as RequestHandler);

export default router;
