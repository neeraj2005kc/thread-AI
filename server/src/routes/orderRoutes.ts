import { Router, RequestHandler } from 'express';
import { createOrder, getOrders, getOrder, validateCoupon } from '../controllers/orderController';
import { getAllOrders, updateOrderStatus } from '../controllers/orderController';
import { protect, adminOnly } from '../middleware/auth';

const router = Router();

const auth = protect as RequestHandler;
const adminAuth = [protect as RequestHandler, adminOnly as RequestHandler];

router.post('/', auth, createOrder as RequestHandler);
router.get('/', auth, getOrders as RequestHandler);
router.get('/:id', auth, getOrder as RequestHandler);
router.post('/coupon', auth, validateCoupon as RequestHandler);
router.get('/admin/all', ...adminAuth, getAllOrders as RequestHandler);
router.put('/admin/:id', ...adminAuth, updateOrderStatus as RequestHandler);

export default router;
