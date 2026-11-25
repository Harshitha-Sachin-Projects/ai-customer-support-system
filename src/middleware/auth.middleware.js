// 
const jwt = require('jsonwebtoken');

// Authentication middleware.
// Verifies whether the incoming request contains a valid JWT.
const authMiddleware = (req, res, next) => {
    try {

        // STEP 1: Read the Authorization header.
        // Expected format: Bearer <JWT_TOKEN>
        const authHeader = req.headers.authorization;

        // STEP 2: Check whether the Authorization header exists
        // and uses the Bearer authentication scheme.
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Access token is required'
            });
        }

        // STEP 3: Extract the JWT from the Authorization header.
        const token = authHeader.split(' ')[1];

        // STEP 4: Verify the JWT using our secret key.
        // This also checks whether the token has expired.
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // STEP 5: Attach authenticated user information
        // to the Express request object.
        // Controllers can access this information using req.user.
        req.user = decoded;

        // STEP 6: Allow the request to continue.
        return next();

    } catch (error) {

        // STEP 7: Reject invalid, malformed or expired tokens.
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired access token'
        });
    }
};

// Export middleware so protected routes can use it.
module.exports = authMiddleware;
