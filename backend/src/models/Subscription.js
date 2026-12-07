import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema(
    {
        subscriberId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Subscriber is required']
        },
        channelId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Channel is required'],
            index: true
        }
    },
    {
        timestamps: true,
        collection: 'subscriptions'
    }
);

subscriptionSchema.index({ subscriberId: 1, channelId: 1 }, { unique: true });

export const Subscription = mongoose.model('Subscription', subscriptionSchema);
