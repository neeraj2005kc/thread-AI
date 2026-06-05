import { Router, RequestHandler } from 'express';
import { createReview, getProductReviews, deleteReview } from '../controllers/reviewController';
import { protect } from '../middleware/auth';

const router = Router();

const auth = protect as RequestHandler;

router.get('/:productId', getProductReviews as RequestHandler);
router.post('/', auth, createReview as RequestHandler);
router.delete('/:id', auth, deleteReview as RequestHandler);

export default router;
