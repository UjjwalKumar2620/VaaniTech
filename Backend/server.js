/**
 * VaaniTech Backend Server
 * 
 * This server provides:
 * - Google OAuth authentication
 * - Audio/Video file upload endpoints
 * - CORS configuration for frontend communication
 */

import express from 'express';
import cors from 'cors';
import session from 'express-session';
import passport from 'passport';
import dotenv from 'dotenv';
dotenv.config();
import path from 'path';
import { fileURLToPath } from 'url';

// Import routes
import authRoutes from './routes/auth.js';
import uploadRoutes from './routes/upload.js';
import aiRoutes from './routes/ai.js';

// Import passport configuration
import './config/passport.js';

// Get directory name for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// ======================
// MIDDLEWARE CONFIGURATION
// ======================

/**
 * CORS Configuration
 * Allows frontend running on localhost:5173 to communicate with backend
 */
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true, // Allow cookies for session management
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

/**
 * Body Parser Middleware
 * Parse JSON and URL-encoded data
 */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * Session Configuration
 * Required for Passport.js OAuth flow
 */
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production', // Use secure cookies in production
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

/**
 * Passport.js Initialization
 * Handles OAuth authentication
 */
app.use(passport.initialize());
app.use(passport.session());

/**
 * Static File Serving
 * Serve uploaded files (for development/testing)
 */
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ======================
// ROUTES
// ======================

/**
 * Health Check Endpoint
 * Used to verify server is running
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'VaaniTech Backend Server is running',
    timestamp: new Date().toISOString()
  });
});

/**
 * Authentication Routes
 * Handles Google OAuth flow
 */
app.use('/auth', authRoutes);

/**
 * Upload Routes
 * Handles audio and video file uploads
 */
app.use('/api', uploadRoutes);

/**
 * AI Routes
 * Handles Chatbot and Interview Review
 */
app.use('/api/ai', aiRoutes);

// ======================
// ERROR HANDLING
// ======================

/**
 * 404 Handler
 * Catch any undefined routes
 */
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.path
  });
});

/**
 * Global Error Handler
 * Catch any server errors
 */
app.use((err, req, res, next) => {
  console.error('Server Error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// ======================
// SERVER STARTUP
// ======================

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   VaaniTech Backend Server Running    ║
╠════════════════════════════════════════╣
║  Port: ${PORT}                        ║
║  Environment: ${process.env.NODE_ENV || 'development'}          ║
║  Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:5173'} ║
╚════════════════════════════════════════╝
  `);
  console.log('✓ Server ready to accept connections');
  console.log('✓ CORS enabled for frontend');
  console.log('✓ Google OAuth configured');
  console.log('✓ Upload endpoints ready\n');
});

export default app;
