/**
 * Authentication Middleware
 * 
 * Protects routes by ensuring user is authenticated before access
 */

/**
 * Check if user is authenticated
 * 
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 * @param {function} next - Express next middleware function
 */
export const isAuthenticated = (req, res, next) => {
    if (req.isAuthenticated()) {
        // User is logged in, proceed to next middleware
        return next();
    }

    // User is not authenticated
    res.status(401).json({
        error: 'Unauthorized',
        message: 'You must be logged in to access this resource'
    });
};

/**
 * Optional Authentication Middleware
 * Continues even if user is not authenticated, but attaches user if available
 * 
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 * @param {function} next - Express next middleware function
 */
export const optionalAuth = (req, res, next) => {
    // Always proceed, user data will be in req.user if authenticated
    next();
};
