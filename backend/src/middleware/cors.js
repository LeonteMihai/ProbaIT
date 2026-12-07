export const corsMiddleware = {
    origin(origin, callback) {
        // Requests without an Origin header come from Postman, curl or server-side code
        if (!origin) return callback(null, true);

        const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean);

        if (allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    optionsSuccessStatus: 200,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
};

// Development: allow every origin
export const corsMiddlewareDev = {
    origin: '*',
    optionsSuccessStatus: 200
};
