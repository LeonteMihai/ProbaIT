import express from 'express';
import * as controller from '../controllers/user.controller.js';
import { authMiddleware } from '../middleware/auth.js';
import { generateUploadIdMiddleware } from '../middleware/generateUploadId.js';
import { avatarUpload } from '../config/multer.js';

const router = express.Router();

router.post('/register', controller.register);
router.post('/login', controller.login);
router.post('/refresh', authMiddleware, controller.refresh);
router.get('/get', authMiddleware, controller.get);
router.post('/edit', authMiddleware, controller.edit);
router.post('/avatar', authMiddleware, generateUploadIdMiddleware, avatarUpload.single('file'), controller.uploadAvatar);
router.get('/avatar', controller.avatar);
router.post('/subscribe', authMiddleware, controller.subscribe);

export default router;
