import mongoose from 'mongoose';

const likeSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User is required']
        },
        vlogId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Vlog',
            required: [true, 'Vlog is required']
        }
    },
    {
        timestamps: true,
        collection: 'likes'
    }
);

// One like per user and vlog
likeSchema.index({ userId: 1, vlogId: 1 }, { unique: true });

export const Like = mongoose.model('Like', likeSchema);
