import express from 'express';
import * as controller from '../controllers/vlog.controller.js';
import { authMiddleware, authOptionalMiddleware } from '../middleware/auth.js';
import { generateUploadIdMiddleware } from '../middleware/generateUploadId.js';
import { videoUpload } from '../config/multer.js';

const router = express.Router();

router.get('/list', authOptionalMiddleware, controller.list);
router.get('/best', authOptionalMiddleware, controller.best);
router.get('/my', authMiddleware, controller.my);
router.get('/get', authOptionalMiddleware, controller.get);
router.get('/video', controller.video);
router.post('/add', authMiddleware, generateUploadIdMiddleware, videoUpload.single('file'), controller.add);
router.post('/remove', authMiddleware, controller.remove);
router.post('/like', authMiddleware, controller.like);
router.post('/view', controller.view);
router.post('/comment', authMiddleware, controller.comment);

export default router;
