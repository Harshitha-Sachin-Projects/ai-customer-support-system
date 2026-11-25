
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

// Import authentication middleware.
const authMiddleware = require('./middleware/auth.middleware');

// Import role-based authorization middleware.
const authorizeRoles = require('./middleware/authorize.middleware');

// Import application routes.
const authRoutes = require('./routes/auth.routes');
const ticketRoutes = require('./routes/ticket.routes');

// Initialize the Express application.
const app = express();

// ------------------------------------------
// GLOBAL MIDDLEWARE CONFIGURATION
// ------------------------------------------

// Helmet adds security-related HTTP headers.
app.use(helmet());

// CORS allows requests from the frontend.
// We will restrict permitted origins before production.
app.use(cors());

// Parse incoming JSON request bodies.
app.use(express.json());

// ------------------------------------------
// HEALTH CHECK API
// ------------------------------------------

// GET /health
// Checks whether the backend is running.
app.get('/health', (req, res) => {
    return res.status(200).json({
        success: true,
        message: 'AI Customer Support API is running'
    });
});

// ------------------------------------------
// TEMPORARY AUTHENTICATION TEST API
// ------------------------------------------

// GET /api/auth/profile
// Requires a valid JWT.
// authMiddleware verifies the token and attaches
// the authenticated user's information to req.user.
app.get('/api/auth/profile', authMiddleware, (req, res) => {

    return res.status(200).json({
        success: true,
        message: 'Authenticated successfully',
        user: req.user
    });
});

// ------------------------------------------
// TEMPORARY ADMIN AUTHORIZATION TEST API
// ------------------------------------------

// GET /api/admin/users
//
// 1. authMiddleware verifies the JWT.
// 2. authorizeRoles checks whether the user is ADMIN.
// 3. The endpoint executes only if both checks pass.
app.get(
    '/api/admin/users',
    authMiddleware,
    authorizeRoles('ADMIN'),
    (req, res) => {

        return res.status(200).json({
            success: true,
            message: 'Admin access granted',
            user: req.user
        });
    }
);

// ------------------------------------------
// APPLICATION ROUTES
// ------------------------------------------

// All authentication APIs start with /api/auth.
app.use('/api/auth', authRoutes);

// All ticket management APIs start with /api/tickets.
app.use('/api/tickets', ticketRoutes);

// Export the Express application.
module.exports = app;
