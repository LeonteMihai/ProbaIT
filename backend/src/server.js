import fs from 'node:fs/promises';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { connectDB } from './config/database.js';
import { corsMiddleware, corsMiddlewareDev } from './middleware/cors.js';
import userRoutes from './routes/user.routes.js';
import vlogRoutes from './routes/vlog.routes.js';

// Variables come from backend/.env, loaded by the npm scripts (node --env-file-if-exists=.env)
const NODE_ENV = process.env.NODE_ENV || 'development';
const PORT = process.env.PORT || 2011;

for (const name of ['MONGODB_URI', 'JWT_SECRET']) {
    if (!process.env[name]) {
        console.error(`Missing ${name}. Copy backend/.env.example to backend/.env and fill it in.`);
        process.exit(1);
    }
}

const app = express();

// Permissive CORS in development, ALLOWED_ORIGINS only in production
if (NODE_ENV === 'development') {
    app.use(cors(corsMiddlewareDev));
    console.log('CORS: development mode, all origins allowed');
} else {
    app.use(cors(corsMiddleware));
    console.log('CORS: production mode, restricted origins');
}

app.use(express.json());

// Request logging (development only)
if (NODE_ENV === 'development') {
    app.use((req, res, next) => {
        console.log(`${req.method} ${req.path}`);
        next();
    });
}

await connectDB();

app.get('/health', (req, res) => {
    res.json({
        success: true,
        status: 'ok',
        message: 'Server is running',
        timestamp: new Date().toISOString(),
        environment: NODE_ENV
    });
});

app.use('/api/user', userRoutes);
app.use('/api/vlog', vlogRoutes);

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Vlog IT API',
        version: '1.0.0',
        endpoints: {
            health: 'GET /health',
            user: {
                register: 'POST /api/user/register',
                login: 'POST /api/user/login',
                refresh: 'POST /api/user/refresh (token)',
                get: 'GET /api/user/get (token)',
                edit: 'POST /api/user/edit (token)',
                uploadAvatar: 'POST /api/user/avatar (token, form-data file)',
                avatar: 'GET /api/user/avatar?id=<userId>',
                subscribe: 'POST /api/user/subscribe (token)'
            },
            vlog: {
                list: 'GET /api/vlog/list?search=&tag= (token?)',
                best: 'GET /api/vlog/best (token?)',
                my: 'GET /api/vlog/my?tag= (token)',
                get: 'GET /api/vlog/get?id=<vlogId> (token?)',
                video: 'GET /api/vlog/video?id=<vlogId>',
                add: 'POST /api/vlog/add (token, form-data file, title, description, tags)',
                remove: 'POST /api/vlog/remove (token)',
                like: 'POST /api/vlog/like (token)',
                view: 'POST /api/vlog/view',
                comment: 'POST /api/vlog/comment (token)'
            }
        }
    });
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Route not found',
        path: req.path
    });
});

const describeError = (err) => {
    if (err instanceof multer.MulterError)
        return { status: err.code === 'LIMIT_FILE_SIZE' ? 413 : 400, error: err.message };
    if (err.name === 'ValidationError')
        return { status: 400, error: Object.values(err.errors)[0]?.message ?? err.message };
    if (err.name === 'CastError')
        return { status: 400, error: `Invalid ${err.path}` };
    if (err.code === 11000)
        return { status: 409, error: 'Duplicate value' };
    if (err.message === 'Not allowed by CORS')
        return { status: 403, error: 'CORS policy violation: origin not allowed' };
    if (err.status >= 400 && err.status < 500)
        return { status: err.status, error: err.message };
    return { status: 500, error: 'Internal server error' };
};

// Express 5 forwards errors thrown in async controllers here
app.use(async (err, req, res, next) => {
    // Drop a file that was stored for a request that then failed
    if (req.file) await fs.rm(req.file.path, { force: true });

    if (res.headersSent) return next(err);

    const { status, error } = describeError(err);
    if (status >= 500) console.error('Global error handler:', err);

    res.status(status).json({
        success: false,
        error,
        ...(status >= 500 && NODE_ENV === 'development' && { details: err.message })
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Environment: ${NODE_ENV}`);
    console.log(`API index: http://localhost:${PORT}/`);
});
