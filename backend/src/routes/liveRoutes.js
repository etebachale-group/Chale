import { Router } from 'express';
import { authRequired, roleRequired } from '../middlewares/authMiddleware.js';
import { getLive, listLives, startLive } from '../controllers/liveController.js';

const router = Router();
router.get('/', listLives);
router.get('/:id', getLive);
router.post('/start', authRequired, roleRequired('creador','admin','superadmin'), startLive);
export default router;
