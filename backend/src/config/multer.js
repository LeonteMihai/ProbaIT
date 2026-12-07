import fs from 'node:fs';
import path from 'node:path';
import multer from 'multer';

export const UPLOADS_DIR = path.resolve(import.meta.dirname, '..', '..', 'uploads');
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

export const uploadPath = (uploadId) => path.join(UPLOADS_DIR, `${uploadId}.dat`);

const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, UPLOADS_DIR);
    },
    filename(req, file, cb) {
        const uploadId = req.generatedUploadId;
        if (!uploadId)
            return cb(new Error('Missing generated uploadId on request'));
        cb(null, `${uploadId}.dat`);
    }
});

function createUploader(allowedMime, maxMegabytes) {
    return multer({
        storage,
        limits: { fileSize: maxMegabytes * 1024 * 1024 },
        fileFilter(req, file, cb) {
            if (allowedMime.has(file.mimetype)) return cb(null, true);
            const error = new Error(`Unsupported file type: ${file.mimetype}`);
            error.status = 400;
            cb(error);
        }
    });
}

export const videoUpload = createUploader(
    new Set(['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime']),
    200
);

export const avatarUpload = createUploader(
    new Set(['image/jpeg', 'image/png', 'image/gif', 'image/webp']),
    5
);
