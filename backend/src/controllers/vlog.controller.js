import mongoose from 'mongoose';
import { Vlog } from '../models/Vlog.js';
import { Like } from '../models/Like.js';
import { Comment } from '../models/Comment.js';
import { Upload } from '../models/Upload.js';
import { Subscription } from '../models/Subscription.js';
import { text, escapeRegex, parseTags, removeUploadFile, sendUpload } from '../utils/request.js';

const BEST_LIMIT = 5;

// Tag filters ignore case: "it" matches "IT"
const CASE_INSENSITIVE = { locale: 'en', strength: 2 };

const isId = (value) => mongoose.Types.ObjectId.isValid(value);

const toVlog = (vlog, likedByCurrentUser) => ({
    id: vlog._id,
    title: vlog.title,
    description: vlog.description,
    tags: vlog.tags,
    views: vlog.views,
    likesCount: vlog.likesCount,
    likedByCurrentUser,
    userId: vlog.userId?._id ?? vlog.userId,
    userName: vlog.userId?.nume ?? '',
    createdAt: vlog.createdAt,
    updatedAt: vlog.updatedAt
});

const toComment = (comment) => ({
    id: comment._id,
    text: comment.text,
    userId: comment.userId?._id ?? comment.userId,
    userName: comment.userId?.nume ?? '',
    createdAt: comment.createdAt
});

// Marks the vlogs the current user liked, with one query for the whole list
const toVlogList = async (vlogs, userId) => {
    const likedIds = new Set();
    if (userId && vlogs.length) {
        const likes = await Like.find({ userId, vlogId: { $in: vlogs.map((vlog) => vlog._id) } }).select('vlogId');
        likes.forEach((like) => likedIds.add(like.vlogId.toString()));
    }
    return vlogs.map((vlog) => toVlog(vlog, likedIds.has(vlog._id.toString())));
};

const invalidVlog = (res) => res.status(400).json({
    success: false,
    error: 'Invalid vlog id'
});

const vlogNotFound = (res) => res.status(404).json({
    success: false,
    error: 'Vlog not found'
});

export const list = async (req, res) => {
    const search = text(req.query.search);
    const tag = text(req.query.tag);

    const filter = {};
    if (search) {
        const pattern = new RegExp(escapeRegex(search), 'i');
        filter.$or = [{ title: pattern }, { tags: pattern }];
    }
    if (tag) filter.tags = tag;

    const vlogs = await Vlog.find(filter)
        .collation(CASE_INSENSITIVE)
        .sort({ createdAt: -1 })
        .populate('userId', 'nume');

    res.json({
        success: true,
        message: 'ALL VLOGS LIST',
        vlogs: await toVlogList(vlogs, req.userId)
    });
};

export const best = async (req, res) => {
    const vlogs = await Vlog.find()
        .sort({ likesCount: -1, createdAt: -1 })
        .limit(BEST_LIMIT)
        .populate('userId', 'nume');

    res.json({
        success: true,
        message: 'MOST LIKED VLOGS LIST',
        vlogs: await toVlogList(vlogs, req.userId)
    });
};

export const my = async (req, res) => {
    const tag = text(req.query.tag);

    const filter = { userId: req.userId };
    if (tag) filter.tags = tag;

    const vlogs = await Vlog.find(filter)
        .collation(CASE_INSENSITIVE)
        .sort({ createdAt: -1 })
        .populate('userId', 'nume');

    res.json({
        success: true,
        message: 'MY VLOGS LIST',
        vlogs: await toVlogList(vlogs, req.userId)
    });
};

export const get = async (req, res) => {
    const vlogId = text(req.query.id);
    if (!isId(vlogId)) return invalidVlog(res);

    const vlog = await Vlog.findById(vlogId).populate('userId', 'nume');
    if (!vlog) return vlogNotFound(res);

    const authorId = vlog.userId?._id ?? vlog.userId;
    const [liked, comments, subscribersCount, subscribed] = await Promise.all([
        req.userId ? Like.exists({ userId: req.userId, vlogId }) : null,
        Comment.find({ vlogId }).sort({ createdAt: -1 }).populate('userId', 'nume'),
        Subscription.countDocuments({ channelId: authorId }),
        req.userId ? Subscription.exists({ subscriberId: req.userId, channelId: authorId }) : null
    ]);

    res.json({
        success: true,
        vlog: {
            ...toVlog(vlog, Boolean(liked)),
            author: {
                id: authorId,
                nume: vlog.userId?.nume ?? '',
                subscribersCount,
                subscribedByCurrentUser: Boolean(subscribed)
            }
        },
        comments: comments.map(toComment)
    });
};

export const add = async (req, res) => {
    const uploadId = req.generatedUploadId;
    const file = req.file;
    const title = text(req.body?.title);

    if (!title || !file) {
        await removeUploadFile(uploadId);
        return res.status(400).json({
            success: false,
            error: 'Title and video file (form-data field "file") are required'
        });
    }

    const vlog = new Vlog({
        userId: req.userId,
        title,
        description: text(req.body.description),
        tags: parseTags(req.body.tags),
        uploadId
    });

    // Validate first, so a rejected vlog leaves no upload record behind
    await vlog.validate();

    await Upload.create({
        _id: uploadId,
        refId: vlog._id,
        kind: 'video',
        fileSize: file.size,
        fileName: file.originalname,
        mimeType: file.mimetype
    });
    await vlog.save();
    await vlog.populate('userId', 'nume');

    res.status(201).json({
        success: true,
        message: 'Vlog created successfully',
        vlog: toVlog(vlog, false)
    });
};

export const remove = async (req, res) => {
    const vlogId = text(req.body?.vlogId);
    if (!isId(vlogId)) return invalidVlog(res);

    const vlog = await Vlog.findById(vlogId);
    if (!vlog) return vlogNotFound(res);

    if (vlog.userId.toString() !== req.userId) {
        return res.status(403).json({
            success: false,
            error: 'You are not allowed to remove this vlog'
        });
    }

    await Promise.all([
        Like.deleteMany({ vlogId }),
        Comment.deleteMany({ vlogId }),
        Upload.deleteOne({ _id: vlog.uploadId }),
        vlog.deleteOne()
    ]);
    await removeUploadFile(vlog.uploadId);

    res.json({
        success: true,
        message: 'Vlog removed successfully'
    });
};

export const like = async (req, res) => {
    const vlogId = text(req.body?.vlogId);
    if (!isId(vlogId)) return invalidVlog(res);

    if (!await Vlog.exists({ _id: vlogId })) return vlogNotFound(res);

    // Toggle: a second call removes the like
    const removed = await Like.findOneAndDelete({ userId: req.userId, vlogId });
    if (!removed)
        await Like.create({ userId: req.userId, vlogId });

    const vlog = await Vlog.findByIdAndUpdate(
        vlogId,
        { $inc: { likesCount: removed ? -1 : 1 } },
        { returnDocument: 'after' }
    );

    res.json({
        success: true,
        message: removed ? 'Like removed' : 'Like added',
        likesCount: vlog.likesCount,
        likedByCurrentUser: !removed
    });
};

export const view = async (req, res) => {
    const vlogId = text(req.body?.vlogId);
    if (!isId(vlogId)) return invalidVlog(res);

    const vlog = await Vlog.findByIdAndUpdate(
        vlogId,
        { $inc: { views: 1 } },
        { returnDocument: 'after' }
    );
    if (!vlog) return vlogNotFound(res);

    res.json({
        success: true,
        views: vlog.views
    });
};

export const comment = async (req, res) => {
    const vlogId = text(req.body?.vlogId);
    const content = text(req.body?.text);
    if (!isId(vlogId)) return invalidVlog(res);

    if (!content) {
        return res.status(400).json({
            success: false,
            error: 'Comment text is required'
        });
    }

    if (!await Vlog.exists({ _id: vlogId })) return vlogNotFound(res);

    const created = await Comment.create({ vlogId, userId: req.userId, text: content });
    await created.populate('userId', 'nume');

    res.status(201).json({
        success: true,
        message: 'Comment added',
        comment: toComment(created)
    });
};

export const video = async (req, res) => {
    const vlogId = text(req.query.id);
    if (!isId(vlogId)) return invalidVlog(res);

    const vlog = await Vlog.findById(vlogId);
    const upload = vlog && await Upload.findById(vlog.uploadId);
    if (!upload) return vlogNotFound(res);

    sendUpload(res, upload);
};
