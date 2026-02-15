/**
 * Authentication Routes
 * 
 * Handles Google OAuth flow:
 * - Initiating authentication
 * - Handling OAuth callback
 * - Getting current user info
 * - Logout
 */

import express from 'express';
import passport from 'passport';

const router = express.Router();

/**
 * GET /auth/google
 * Initiates Google OAuth flow
 * 
 * When user clicks "Login with Google", redirect them to this endpoint
 */
router.get('/google',
    passport.authenticate('google', {
        scope: ['profile', 'email']
    })
);

/**
 * GET /auth/google/callback
 * Google OAuth callback endpoint
 * 
 * Google redirects here after user grants/denies permission
 * If successful, redirects to frontend dashboard
 * If failed, redirects to frontend login page with error
 */
router.get('/google/callback',
    passport.authenticate('google', { failureRedirect: '/auth/failure' }),
    (req, res) => {
        // Authentication successful
        console.log('✓ OAuth callback successful for:', req.user.email);

        // Redirect to frontend dashboard
        const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
        res.redirect(`${frontendUrl}/dashboard`);
    }
);

/**
 * GET /auth/failure
 * OAuth failure handler
 * 
 * Called when authentication fails
 */
router.get('/failure', (req, res) => {
    res.status(401).json({
        error: 'Authentication failed',
        message: 'Failed to authenticate with Google'
    });
});

/**
 * GET /auth/user
 * Get current authenticated user information
 * 
 * Returns user profile if authenticated, otherwise 401
 */
router.get('/user', (req, res) => {
    if (req.isAuthenticated()) {
        res.json({
            success: true,
            user: req.user
        });
    } else {
        res.status(401).json({
            success: false,
            error: 'Not authenticated',
            message: 'Please log in to view user information'
        });
    }
});

/**
 * GET /auth/logout
 * Logout current user
 * 
 * Destroys session and logs user out
 */
router.get('/logout', (req, res) => {
    const userEmail = req.user?.email || 'Unknown user';

    req.logout((err) => {
        if (err) {
            console.error('Logout error:', err);
            return res.status(500).json({
                error: 'Logout failed',
                message: 'An error occurred during logout'
            });
        }

        console.log('✓ User logged out:', userEmail);

        // Destroy session
        req.session.destroy((err) => {
            if (err) {
                console.error('Session destruction error:', err);
            }

            res.json({
                success: true,
                message: 'Logged out successfully'
            });
        });
    });
});

/**
 * GET /auth/status
 * Check authentication status
 * 
 * Useful for frontend to check if user is still logged in
 */
router.get('/status', (req, res) => {
    res.json({
        isAuthenticated: req.isAuthenticated(),
        user: req.isAuthenticated() ? {
            name: req.user.name,
            email: req.user.email,
            picture: req.user.picture
        } : null
    });
});

export default router;
