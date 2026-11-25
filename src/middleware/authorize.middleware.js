
/*
 * Authorization Middleware
 *
 * Purpose:
 * Checks whether an authenticated user has permission
 * to access a particular API based on their role.
 *
 * Example:
 * authorizeRoles('ADMIN')
 * authorizeRoles('CUSTOMER', 'ADMIN')
 */

const authorizeRoles = (...allowedRoles) => {

    /*
     * Return an Express middleware function.
     *
     * allowedRoles is an array containing the roles
     * permitted to access the requested API.
     */

    return (req, res, next) => {

        // STEP 1: Check whether authentication middleware
        // has attached the logged-in user's information.
        //
        // req.user is populated by auth.middleware.js
        // after successfully verifying the JWT.

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required'
            });
        }

        // STEP 2: Check whether the logged-in user's role
        // exists in the list of permitted roles.
        //
        // Example:
        // allowedRoles = ['ADMIN']
        // req.user.role = 'CUSTOMER'
        //
        // In this case, the condition will be true.

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: 'You do not have permission to access this resource'
            });
        }

        // STEP 3: The user has the required permission.
        // Allow the request to continue to the next middleware
        // or controller.

        return next();
    };
};

// Export the middleware so it can be reused in routes.
module.exports = authorizeRoles;
