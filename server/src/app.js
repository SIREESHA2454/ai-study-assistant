// src/app.js

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

const app = express();

// ─── SECURITY MIDDLEWARE ─────────────────────────────────────────
// helmet() sets ~15 HTTP headers that block common attacks.
// Example: X-Frame-Options prevents clickjacking attacks.
app.use(helmet());

// cors() allows your React app to call this API.
// Without this, browsers block cross-origin requests.
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true, // allows cookies to be sent cross-origin
}));

// ─── RATE LIMITING ───────────────────────────────────────────────
// Limits each IP to 100 requests per 15 minutes.
// Prevents abuse of your API and OpenAI cost exploitation.
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: {
    success: false,
    error: { code: 'RATE_LIMIT', message: 'Too many requests' }
  }
});
app.use('/api', limiter);

// ─── BODY PARSING ────────────────────────────────────────────────
// Allows Express to read JSON request bodies.
// Without this, req.body is undefined.
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ─── HEALTH CHECK ────────────────────────────────────────────────
// Always have a health check endpoint.
// Used by Docker, load balancers, and monitoring tools to verify
// the server is alive.
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ─── ROUTES ──────────────────────────────────────────────────────
// We'll add routes here as we build each feature.
// Example: app.use('/api/v1/auth', authRoutes);

// ─── 404 HANDLER ─────────────────────────────────────────────────
// If no route matched, send a clean 404 response.
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: { code: 'NOT_FOUND', message: 'Route not found' }
  });
});

// ─── GLOBAL ERROR HANDLER ────────────────────────────────────────
// Any error passed to next(err) anywhere in your app lands here.
// This is Express's error handling convention — 4 parameters.
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message: err.message || 'Something went wrong'
    }
  });
});

export default app;