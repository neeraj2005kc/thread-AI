import { Router, RequestHandler } from 'express';
import {
  getProducts, getProduct, createProduct, updateProduct, deleteProduct,
  getFeaturedProducts, getTrendingProducts, getRelatedProducts,
  getCategories, createCategory,
} from '../controllers/productController';
import { protect, adminOnly } from '../middleware/auth';

const router = Router();

const adminAuth = [protect as RequestHandler, adminOnly as RequestHandler];

router.get('/', getProducts as RequestHandler);
router.get('/featured', getFeaturedProducts as RequestHandler);
router.get('/trending', getTrendingProducts as RequestHandler);
router.get('/categories', getCategories as RequestHandler);
router.get('/:id', getProduct as RequestHandler);
router.get('/:id/related', getRelatedProducts as RequestHandler);
router.post('/', ...adminAuth, createProduct as RequestHandler);
router.put('/:id', ...adminAuth, updateProduct as RequestHandler);
router.delete('/:id', ...adminAuth, deleteProduct as RequestHandler);
router.post('/categories', ...adminAuth, createCategory as RequestHandler);

export default router;
