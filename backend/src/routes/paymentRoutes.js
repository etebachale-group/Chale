import { Router } from 'express';
import { authRequired } from '../middlewares/authMiddleware.js';
import { subscribe } from '../controllers/paymentController.js';

const router = Router();
router.post('/subscribe', authRequired, subscribe);
export default router;
