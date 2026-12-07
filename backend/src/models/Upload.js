import mongoose from 'mongoose';

// Metadata for a file stored on disk as uploads/<_id>.dat
const uploadSchema = new mongoose.Schema(
    {
        refId: { // Vlog id for videos, user id for avatars
            type: mongoose.Schema.Types.ObjectId,
            required: [true, 'RefId is required']
        },
        kind: {
            type: String,
            enum: ['video', 'avatar'],
            required: [true, 'Kind is required']
        },
        fileSize: {
            type: Number,
            required: [true, 'FileSize is required']
        },
        fileName: {
            type: String,
            trim: true,
            required: [true, 'FileName is required']
        },
        mimeType: {
            type: String,
            trim: true,
            required: [true, 'MimeType is required']
        }
    },
    {
        timestamps: true,
        collection: 'uploads'
    }
);

export const Upload = mongoose.model('Upload', uploadSchema);
