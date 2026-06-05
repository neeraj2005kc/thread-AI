import { Router, RequestHandler } from 'express';
import { getWishlist, addToWishlist, removeFromWishlist } from '../controllers/wishlistController';
import { protect } from '../middleware/auth';

const router = Router();

const auth = protect as RequestHandler;

router.get('/', auth, getWishlist as RequestHandler);
router.post('/', auth, addToWishlist as RequestHandler);
router.delete('/:productId', auth, removeFromWishlist as RequestHandler);

export default router;
