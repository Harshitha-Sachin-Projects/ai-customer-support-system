
const userService = require('../services/user.service');

// Controller function to handle user registration requests.
const register = async (req, res) => {
    try {

        // STEP 1: Extract user details from the request body.
        // The client sends these details in JSON format.
        const { name, email, password } = req.body || {};

        // STEP 2: Validate the incoming request.
        // Ensure all required fields are provided and are strings.
        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !name.trim() ||
            !email.trim() ||
            !password 
        ) {
            return res.status(400).json({
                success: false,
                message: 'Name, email and password are required'
            });
        }

        // STEP 3: Normalize user input.
        // Remove unnecessary spaces from name and email.
        // Convert email to lowercase for consistent email matching.
        const normalizedName = name.trim();
        const normalizedEmail = email.trim().toLowerCase();

        // STEP 4: Call the User Service.
        // The Service handles business logic:
        // checking duplicate emails, hashing passwords and saving users.
        const user = await userService.registerUser({
            name: normalizedName,
            email: normalizedEmail,
            password
        });

        // STEP 5: Send a success response.
        // HTTP 201 means a new resource was successfully created.
        return res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: user
        });
    } catch (error) {

        // STEP 6: Handle duplicate email errors.
        // HTTP 409 means the request conflicts with existing data.
        if (error.message === 'EMAIL_ALREADY_EXISTS') {
            return res.status(409).json({
                success: false,
                message: 'Email is already registered'
            });
        }

        // STEP 7: Handle unexpected server errors.
        // Log the actual error for debugging.
        // Do not expose internal error details to the client.
        console.error('Registration error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// Controller function to handle user login requests.
const login = async (req, res) => {
    try {
        // STEP 1: Extract email and password from request body.
        const { email, password } = req.body || {};

        // STEP 2: Validate required fields.
        if (
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            });
        }

        // STEP 3: Normalize the email address.
        const normalizedEmail = email.trim().toLowerCase();

        // STEP 4: Call the User Service to authenticate the user.
        const result = await userService.loginUser({
            email: normalizedEmail,
            password
        });

        // STEP 5: Return the JWT and safe user details.
        return res.status(200).json({
            success: true,
            message: 'Login successful',
            data: result
        });

    } catch (error) {
        // STEP 6: Handle invalid login credentials.
        if (error.message === 'INVALID_CREDENTIALS') {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // STEP 7: Handle inactive accounts.
        if (error.message === 'ACCOUNT_INACTIVE') {
            return res.status(403).json({
                success: false,
                message: 'Your account is inactive'
            });
        }

        // STEP 8: Handle unexpected errors.
        console.error('Login error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};


// Export the register controller so it can be used by the routes.
module.exports = {
    register,
    login
};

