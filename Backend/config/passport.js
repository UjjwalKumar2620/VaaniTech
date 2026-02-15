/**
 * Passport.js Configuration for Google OAuth 2.0
 * 
 * This file configures the Google OAuth strategy and defines
 * how user data is serialized/deserialized for sessions.
 */

import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Google OAuth Strategy Configuration
 * 
 * To get credentials:
 * 1. Go to https://console.cloud.google.com/
 * 2. Create a new project or select existing
 * 3. Enable Google+ API
 * 4. Go to Credentials → Create Credentials → OAuth 2.0 Client ID
 * 5. Add authorized redirect URI: http://localhost:5000/auth/google/callback
 */
// Only initialize Google OAuth if credentials are provided
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
    passport.use(new GoogleStrategy({
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: process.env.GOOGLE_CALLBACK_URL || 'https://vani-tech.vercel.app/auth/google/callback',
        scope: ['profile', 'email']
    },
        /**
         * Verify Callback
         * Called when user successfully authenticates with Google
         * 
         * @param {string} accessToken - OAuth access token
         * @param {string} refreshToken - OAuth refresh token
         * @param {object} profile - User profile from Google
         * @param {function} done - Callback to complete authentication
         */
        async (accessToken, refreshToken, profile, done) => {
            try {
                // Extract user information from Google profile
                const user = {
                    googleId: profile.id,
                    email: profile.emails[0].value,
                    name: profile.displayName,
                    firstName: profile.name.givenName,
                    lastName: profile.name.familyName,
                    picture: profile.photos[0].value,
                    accessToken: accessToken
                };

                console.log('✓ User authenticated:', user.email);

                // In a real application, you would:
                // 1. Check if user exists in database
                // 2. Create new user if not exists
                // 3. Update last login timestamp
                // For this demo, we'll just pass the user object

                return done(null, user);
            } catch (error) {
                console.error('Authentication error:', error);
                return done(error, null);
            }
        }
    ));
} else {
    console.warn('⚠ Google OAuth not configured (GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET missing). Auth routes will not work.');
}

/**
 * Serialize User
 * Determines what user data should be stored in the session
 * 
 * @param {object} user - User object from verify callback
 * @param {function} done - Callback
 */
passport.serializeUser((user, done) => {
    // Store only the Google ID in session (minimal data)
    done(null, user.googleId);
});

/**
 * Deserialize User
 * Retrieves full user object from session data
 * 
 * @param {string} googleId - Google ID from session
 * @param {function} done - Callback
 */
passport.deserializeUser(async (googleId, done) => {
    try {
        // In a real application, you would fetch user from database
        // For this demo, we'll create a minimal user object
        // Note: In production, you should query your database here

        const user = {
            googleId: googleId
            // Other user data would be fetched from database
        };

        done(null, user);
    } catch (error) {
        done(error, null);
    }
});

export default passport;
