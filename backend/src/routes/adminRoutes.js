import { Router } from 'express';
import { authRequired } from '../middlewares/authMiddleware.js';
import { requireAdmin, requireSuperAdmin } from '../middlewares/adminMiddleware.js';
import { createAdmin, listUsers, managePlans, updateUser, listVideosAdmin, deleteVideoAdmin } from '../controllers/adminController.js';

const router = Router();

router.get('/users', authRequired, requireAdmin, listUsers);
router.put('/users/:id', authRequired, requireAdmin, updateUser);
router.post('/admins', authRequired, requireSuperAdmin, createAdmin);

router.get('/subscriptions', authRequired, requireAdmin, managePlans);
router.post('/subscriptions', authRequired, requireAdmin, managePlans);
router.put('/subscriptions/:id', authRequired, requireAdmin, managePlans);
router.delete('/subscriptions/:id', authRequired, requireAdmin, managePlans);

router.get('/videos', authRequired, requireAdmin, listVideosAdmin);
router.delete('/videos/:id', authRequired, requireAdmin, deleteVideoAdmin);

export default router;
