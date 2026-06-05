import { Router, RequestHandler } from 'express';
import { register, login, googleAuth, getProfile, updateProfile, addAddress, updateAddress, deleteAddress, getAllUsers } from '../controllers/authController';
import { protect, adminOnly } from '../middleware/auth';

const router = Router();

router.post('/register', register as RequestHandler);
router.post('/login', login as RequestHandler);
router.post('/google', googleAuth as RequestHandler);
router.get('/profile', protect as RequestHandler, getProfile as RequestHandler);
router.put('/profile', protect as RequestHandler, updateProfile as RequestHandler);
router.post('/address', protect as RequestHandler, addAddress as RequestHandler);
router.put('/address/:addressId', protect as RequestHandler, updateAddress as RequestHandler);
router.delete('/address/:addressId', protect as RequestHandler, deleteAddress as RequestHandler);
router.get('/users', protect as RequestHandler, adminOnly as RequestHandler, getAllUsers as RequestHandler);

export default router;
