import mongoose from 'mongoose';

// The upload id doubles as the file name on disk, so multer needs it before the file arrives
export function generateUploadIdMiddleware(req, _res, next) {
    if (!req.generatedUploadId)
        req.generatedUploadId = new mongoose.Types.ObjectId().toString();

    next();
}
