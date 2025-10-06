import { Router } from 'express';
import multer from 'multer';
import fs from 'fs';
import { addComment, getVideo, listVideos, registerView, toggleLike, uploadVideo } from '../controllers/videoController.js';
import { authRequired, roleRequired } from '../middlewares/authMiddleware.js';

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = process.env.UPLOAD_DIR || 'uploads';
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '_')),
});
const upload = multer({ storage });

const router = Router();
router.get('/', listVideos);
router.post('/upload', authRequired, roleRequired('creador', 'admin', 'superadmin'), upload.single('video'), uploadVideo);
router.get('/:id', getVideo);
router.post('/:id/view', registerView);
router.post('/:id/like', authRequired, toggleLike);
router.post('/:id/comment', authRequired, addComment);

export default router;
