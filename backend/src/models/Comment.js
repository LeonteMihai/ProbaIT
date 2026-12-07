import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
    {
        vlogId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Vlog',
            required: [true, 'Vlog is required'],
            index: true
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User is required']
        },
        text: {
            type: String,
            required: [true, 'Comment text is required'],
            trim: true,
            maxlength: [500, 'Comment must be at most 500 characters']
        }
    },
    {
        timestamps: true,
        collection: 'comments'
    }
);

export const Comment = mongoose.model('Comment', commentSchema);
