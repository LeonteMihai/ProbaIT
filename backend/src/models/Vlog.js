import mongoose from 'mongoose';

const vlogSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User is required'],
            index: true
        },
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            minlength: [2, 'Title must be between 2 and 100 characters'],
            maxlength: [100, 'Title must be between 2 and 100 characters']
        },
        description: {
            type: String,
            trim: true,
            maxlength: [2000, 'Description must be at most 2000 characters'],
            default: ''
        },
        tags: {
            type: [String],
            default: []
        },
        uploadId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Upload',
            required: [true, 'UploadId is required']
        },
        views: {
            type: Number,
            default: 0,
            min: 0
        },
        likesCount: {
            type: Number,
            default: 0,
            min: 0
        }
    },
    {
        timestamps: true,
        collection: 'vlogs'
    }
);

vlogSchema.index({ likesCount: -1, createdAt: -1 });

export const Vlog = mongoose.model('Vlog', vlogSchema);
