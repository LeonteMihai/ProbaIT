import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { User } from '../models/User.js';
import { Upload } from '../models/Upload.js';
import { Subscription } from '../models/Subscription.js';
import { generateToken } from '../utils/jwt.js';
import { text, removeUploadFile, sendUpload } from '../utils/request.js';

const BCRYPT_HASH = /^\$2[aby]\$\d{2}\$/;
const PASSWORD_MIN_LENGTH = 8;

const tokenFor = (user) => generateToken({
    userId: user._id.toString(),
    email: user.email,
    nume: user.nume,
    telefon: user.telefon
});

const publicUser = (user, extras = {}) => ({
    id: user._id,
    nume: user.nume,
    email: user.email,
    telefon: user.telefon,
    avatarUploadId: user.avatarUploadId ?? null,
    createdAt: user.createdAt,
    ...extras
});

const sameText = (a, b) => {
    const left = Buffer.from(a);
    const right = Buffer.from(b);
    return left.length === right.length && crypto.timingSafeEqual(left, right);
};

const checkPassword = async (user, parola) => {
    if (typeof user.parola !== 'string') return false;

    if (BCRYPT_HASH.test(user.parola))
        return bcrypt.compare(parola, user.parola);

    // Accounts from the first version store the password as plain text: compare it, then replace it with a hash.
    // updateOne skips schema validation, so older documents that miss newer rules still migrate.
    if (!sameText(parola, user.parola)) return false;
    await User.updateOne({ _id: user._id }, { $set: { parola: await bcrypt.hash(parola, 12) } });
    return true;
};

export const register = async (req, res) => {
    const nume = text(req.body?.nume);
    const telefon = text(req.body?.telefon);
    const email = text(req.body?.email).toLowerCase();
    const parola = typeof req.body?.parola === 'string' ? req.body.parola : '';

    if (!nume || !telefon || !email || !parola) {
        return res.status(400).json({
            success: false,
            error: 'Nume, telefon, email and parola are required'
        });
    }

    if (parola.length < PASSWORD_MIN_LENGTH) {
        return res.status(400).json({
            success: false,
            error: `Password must be at least ${PASSWORD_MIN_LENGTH} characters`
        });
    }

    if (await User.exists({ email })) {
        return res.status(409).json({
            success: false,
            error: 'User with this email already exists'
        });
    }

    // Schema rules (name length, email and phone format) are checked by Mongoose; failures become 400
    const user = await User.create({
        nume,
        telefon,
        email,
        parola: await bcrypt.hash(parola, 12)
    });

    res.status(201).json({
        success: true,
        message: 'User registered successfully',
        token: tokenFor(user),
        user: publicUser(user, { subscribersCount: 0 })
    });
};

export const login = async (req, res) => {
    const email = text(req.body?.email).toLowerCase();
    const parola = typeof req.body?.parola === 'string' ? req.body.parola : '';

    if (!email || !parola) {
        return res.status(400).json({
            success: false,
            error: 'Email and parola are required'
        });
    }

    const user = await User.findOne({ email });
    if (!user || !(await checkPassword(user, parola))) {
        return res.status(401).json({
            success: false,
            error: 'Invalid email or password'
        });
    }

    res.json({
        success: true,
        message: 'Login successful',
        token: tokenFor(user),
        user: publicUser(user)
    });
};

export const refresh = async (req, res) => {
    const user = await User.findById(req.userId);
    if (!user) {
        return res.status(404).json({
            success: false,
            error: 'User not found'
        });
    }

    res.json({
        success: true,
        message: 'Token refreshed successfully',
        token: tokenFor(user),
        user: publicUser(user)
    });
};

export const get = async (req, res) => {
    const user = await User.findById(req.userId);
    if (!user) {
        return res.status(404).json({
            success: false,
            error: 'User not found'
        });
    }

    const subscribersCount = await Subscription.countDocuments({ channelId: user._id });

    res.json({
        success: true,
        user: publicUser(user, { subscribersCount })
    });
};

export const edit = async (req, res) => {
    const nume = text(req.body?.nume);
    const telefon = text(req.body?.telefon);
    const email = text(req.body?.email).toLowerCase();

    if (!nume && !telefon && !email) {
        return res.status(400).json({
            success: false,
            error: 'Send at least one of nume, telefon, email'
        });
    }

    const user = await User.findById(req.userId);
    if (!user) {
        return res.status(404).json({
            success: false,
            error: 'User not found'
        });
    }

    if (email && email !== user.email && await User.exists({ email })) {
        return res.status(409).json({
            success: false,
            error: 'User with this email already exists'
        });
    }

    if (nume) user.nume = nume;
    if (telefon) user.telefon = telefon;
    if (email) user.email = email;
    await user.save();

    const subscribersCount = await Subscription.countDocuments({ channelId: user._id });

    // The token carries nume and email, so the client receives a fresh one
    res.json({
        success: true,
        message: 'Profile updated successfully',
        token: tokenFor(user),
        user: publicUser(user, { subscribersCount })
    });
};

export const uploadAvatar = async (req, res) => {
    const uploadId = req.generatedUploadId;
    const file = req.file;
    if (!file) {
        return res.status(400).json({
            success: false,
            error: 'Image file is required (form-data field "file")'
        });
    }

    const user = await User.findById(req.userId);
    if (!user) {
        await removeUploadFile(uploadId);
        return res.status(404).json({
            success: false,
            error: 'User not found'
        });
    }

    await Upload.create({
        _id: uploadId,
        refId: user._id,
        kind: 'avatar',
        fileSize: file.size,
        fileName: file.originalname,
        mimeType: file.mimetype
    });

    const previousUploadId = user.avatarUploadId;
    await User.updateOne({ _id: user._id }, { $set: { avatarUploadId: uploadId } });
    if (previousUploadId) {
        await Upload.deleteOne({ _id: previousUploadId });
        await removeUploadFile(previousUploadId);
    }

    user.avatarUploadId = uploadId;
    res.json({
        success: true,
        message: 'Avatar updated successfully',
        user: publicUser(user)
    });
};

export const avatar = async (req, res) => {
    const userId = text(req.query.id);
    if (!mongoose.Types.ObjectId.isValid(userId)) {
        return res.status(400).json({
            success: false,
            error: 'Invalid user id'
        });
    }

    const user = await User.findById(userId);
    const upload = user?.avatarUploadId && await Upload.findById(user.avatarUploadId);
    if (!upload) {
        return res.status(404).json({
            success: false,
            error: 'Avatar not found'
        });
    }

    sendUpload(res, upload);
};

export const subscribe = async (req, res) => {
    const channelId = text(req.body?.channelId);
    if (!mongoose.Types.ObjectId.isValid(channelId)) {
        return res.status(400).json({
            success: false,
            error: 'Invalid channel'
        });
    }

    if (channelId === req.userId) {
        return res.status(400).json({
            success: false,
            error: 'You cannot subscribe to yourself'
        });
    }

    if (!await User.exists({ _id: channelId })) {
        return res.status(404).json({
            success: false,
            error: 'Channel not found'
        });
    }

    // Toggle: a second call removes the subscription
    const removed = await Subscription.findOneAndDelete({ subscriberId: req.userId, channelId });
    if (!removed)
        await Subscription.create({ subscriberId: req.userId, channelId });

    const subscribersCount = await Subscription.countDocuments({ channelId });

    res.json({
        success: true,
        message: removed ? 'Unsubscribed' : 'Subscribed',
        subscribed: !removed,
        subscribersCount
    });
};
