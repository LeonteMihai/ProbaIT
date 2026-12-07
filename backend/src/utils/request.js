import fs from 'node:fs/promises';
import { uploadPath } from '../config/multer.js';

// Returns a trimmed string, or '' when the value is missing or not a string.
// Controllers read every request value through it, so an object such as { "$gt": "" }
// never reaches a MongoDB filter.
export const text = (value) => (typeof value === 'string' ? value.trim() : '');

export const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// "IT, Sport,it" -> ["IT", "Sport"]: trimmed, without empty entries or case-insensitive duplicates
export const parseTags = (value) => {
    const raw = Array.isArray(value) ? value : text(value).split(',');
    const seen = new Set();
    const tags = [];
    for (const item of raw) {
        const tag = text(item).slice(0, 30);
        if (tag && !seen.has(tag.toLowerCase())) {
            seen.add(tag.toLowerCase());
            tags.push(tag);
        }
    }
    return tags.slice(0, 10);
};

export const removeUploadFile = async (uploadId) => {
    if (!uploadId) return;
    await fs.rm(uploadPath(uploadId), { force: true });
};

// Streams a stored file; sendFile answers Range requests, which the browser video player needs for seeking
export const sendUpload = (res, upload) => {
    res.type(upload.mimeType);
    res.sendFile(uploadPath(upload._id), (err) => {
        if (err && !res.headersSent) {
            res.status(404).json({
                success: false,
                error: 'File not found on storage'
            });
        }
    });
};
