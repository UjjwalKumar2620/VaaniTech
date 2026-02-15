/**
 * Upload Routes
 * 
 * Handles audio and video file uploads from frontend
 * Files are stored in /uploads/audio and /uploads/video directories
 */

import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { isAuthenticated } from '../middleware/auth.js';

const router = express.Router();

// Get directory name for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ======================
// MULTER CONFIGURATION
// ======================

/**
 * Audio Storage Configuration
 * Saves audio files to /uploads/audio with timestamp-based naming
 */
const audioStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = path.join(__dirname, '../uploads/audio');
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        // Generate unique filename: audio_timestamp_originalname
        const timestamp = Date.now();
        const ext = path.extname(file.originalname);
        const basename = path.basename(file.originalname, ext);
        cb(null, `audio_${timestamp}_${basename}${ext}`);
    }
});

/**
 * Video Storage Configuration
 * Saves video files to /uploads/video with timestamp-based naming
 */
const videoStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = path.join(__dirname, '../uploads/video');
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        // Generate unique filename: video_timestamp_originalname
        const timestamp = Date.now();
        const ext = path.extname(file.originalname);
        const basename = path.basename(file.originalname, ext);
        cb(null, `video_${timestamp}_${basename}${ext}`);
    }
});

/**
 * File Filter for Audio
 * Validates audio file types
 */
const audioFileFilter = (req, file, cb) => {
    const allowedMimes = [
        'audio/webm',
        'audio/mp4',
        'audio/mpeg',
        'audio/wav',
        'audio/ogg',
        'audio/mp3'
    ];

    if (allowedMimes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error(`Invalid audio file type: ${file.mimetype}. Allowed types: ${allowedMimes.join(', ')}`), false);
    }
};

/**
 * File Filter for Video
 * Validates video file types
 */
const videoFileFilter = (req, file, cb) => {
    const allowedMimes = [
        'video/webm',
        'video/mp4',
        'video/ogg',
        'video/quicktime'
    ];

    if (allowedMimes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error(`Invalid video file type: ${file.mimetype}. Allowed types: ${allowedMimes.join(', ')}`), false);
    }
};

/**
 * Audio Upload Middleware
 * - Max file size: 10MB
 * - Accepted formats: webm, mp4, mpeg, wav, ogg, mp3
 */
const uploadAudio = multer({
    storage: audioStorage,
    fileFilter: audioFileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB
    }
}).single('audio');

/**
 * Video Upload Middleware
 * - Max file size: 50MB
 * - Accepted formats: webm, mp4, ogg, quicktime
 */
const uploadVideo = multer({
    storage: videoStorage,
    fileFilter: videoFileFilter,
    limits: {
        fileSize: 50 * 1024 * 1024 // 50MB
    }
}).single('video');

// ======================
// ROUTES
// ======================

/**
 * POST /api/upload-audio
 * Upload audio recording
 * 
 * Protected route - requires authentication
 * Accepts multipart/form-data with 'audio' field
 * 
 * Request:
 * - Body: FormData with 'audio' file
 * 
 * Response:
 * - 200: { success: true, file: { filename, path, size, mimetype } }
 * - 401: Authentication required
 * - 400: Invalid file or missing file
 * - 413: File too large
 */
router.post('/upload-audio', isAuthenticated, (req, res) => {
    uploadAudio(req, res, (err) => {
        if (err instanceof multer.MulterError) {
            // Multer-specific error
            console.error('Multer error:', err);

            if (err.code === 'LIMIT_FILE_SIZE') {
                return res.status(413).json({
                    error: 'File too large',
                    message: 'Audio file must be less than 10MB'
                });
            }

            return res.status(400).json({
                error: 'Upload error',
                message: err.message
            });
        } else if (err) {
            // Other errors (e.g., file type validation)
            console.error('Upload error:', err);
            return res.status(400).json({
                error: 'Invalid file',
                message: err.message
            });
        }

        // Check if file was uploaded
        if (!req.file) {
            return res.status(400).json({
                error: 'No file uploaded',
                message: 'Please provide an audio file'
            });
        }

        // Success
        console.log('✓ Audio uploaded:', req.file.filename, 'by', req.user.email);

        res.json({
            success: true,
            message: 'Audio uploaded successfully',
            file: {
                filename: req.file.filename,
                path: `/uploads/audio/${req.file.filename}`,
                size: req.file.size,
                mimetype: req.file.mimetype,
                uploadedAt: new Date().toISOString()
            }
        });
    });
});

/**
 * POST /api/upload-video
 * Upload video recording
 * 
 * Protected route - requires authentication
 * Accepts multipart/form-data with 'video' field
 * 
 * Request:
 * - Body: FormData with 'video' file
 * 
 * Response:
 * - 200: { success: true, file: { filename, path, size, mimetype } }
 * - 401: Authentication required
 * - 400: Invalid file or missing file
 * - 413: File too large
 */
router.post('/upload-video', isAuthenticated, (req, res) => {
    uploadVideo(req, res, (err) => {
        if (err instanceof multer.MulterError) {
            // Multer-specific error
            console.error('Multer error:', err);

            if (err.code === 'LIMIT_FILE_SIZE') {
                return res.status(413).json({
                    error: 'File too large',
                    message: 'Video file must be less than 50MB'
                });
            }

            return res.status(400).json({
                error: 'Upload error',
                message: err.message
            });
        } else if (err) {
            // Other errors (e.g., file type validation)
            console.error('Upload error:', err);
            return res.status(400).json({
                error: 'Invalid file',
                message: err.message
            });
        }

        // Check if file was uploaded
        if (!req.file) {
            return res.status(400).json({
                error: 'No file uploaded',
                message: 'Please provide a video file'
            });
        }

        // Success
        console.log('✓ Video uploaded:', req.file.filename, 'by', req.user.email);

        res.json({
            success: true,
            message: 'Video uploaded successfully',
            file: {
                filename: req.file.filename,
                path: `/uploads/video/${req.file.filename}`,
                size: req.file.size,
                mimetype: req.file.mimetype,
                uploadedAt: new Date().toISOString()
            }
        });
    });
});

/**
 * GET /api/uploads
 * Get list of user's uploaded files (optional feature)
 * 
 * Protected route - requires authentication
 */
router.get('/uploads', isAuthenticated, (req, res) => {
    res.json({
        message: 'This endpoint would return a list of user uploads',
        note: 'Implementation requires database to track user uploads'
    });
});

export default router;
