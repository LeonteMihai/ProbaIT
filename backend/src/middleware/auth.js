import { verifyToken } from '../utils/jwt.js';

const readBearerToken = (req) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
    return authHeader.substring(7) || null;
};

export const authMiddleware = (req, res, next) => {
    const token = readBearerToken(req);
    if (!token) {
        return res.status(401).json({
            success: false,
            error: 'No token provided. Authorization header must be in format: Bearer <token>'
        });
    }

    try {
        const decoded = verifyToken(token);
        req.userId = decoded.userId;
        req.email = decoded.email;
        next();
    }
    catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                error: 'Token expired',
                expiredAt: error.expiredAt
            });
        }
        return res.status(401).json({
            success: false,
            error: 'Invalid token'
        });
    }
};

// Lets guests through; sets req.userId only when a valid token is present
export const authOptionalMiddleware = (req, res, next) => {
    req.userId = null;
    req.email = null;

    const token = readBearerToken(req);
    if (token) {
        try {
            const decoded = verifyToken(token);
            req.userId = decoded.userId;
            req.email = decoded.email;
        }
        catch {
            console.warn('authOptionalMiddleware: invalid or expired token, continuing as guest');
        }
    }
    next();
};
