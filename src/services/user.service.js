
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
// Import the User Model.
// The User Model is responsible for communicating with MySQL.
const userModel = require('../models/user.models');

// Register a new user.
// This function contains the business logic for user registration.
const registerUser = async ({ name, email, password }) => {

    // STEP 1: Check whether the email is already registered.
    // We call the User Model to search for an existing user.
    const existingUser = await userModel.findUserByEmail(email);

    // If a user with this email already exists,
    // stop the registration process and return an error.
    if (existingUser) {
        throw new Error('EMAIL_ALREADY_EXISTS');
    }

    // STEP 2: Hash the user's password.
    // Never store plain-text passwords in the database.
    // bcrypt uses 12 salt rounds to generate a secure password hash.
    const passwordHash = await bcrypt.hash(password, 12);

    // STEP 3: Save the new user in the database.
    // Call the User Model and pass the required user details.
    const userId = await userModel.createUser({
        name,
        email,
        passwordHash
    });

    // STEP 4: Return the registered user's information.
    // Do not return the password or password hash in the API response.
    return {
        id: userId,
        name,
        email,
        role: 'CUSTOMER'
    };
};

// Login an existing user.
// This function handles the business logic for user authentication.
const loginUser = async ({ email, password }) => {

    // STEP 1: Find the user using their email address.
    // We reuse the existing User Model function.
    const user = await userModel.findUserByEmail(email);

    // STEP 2: Check whether the user exists.
    // Use the same error for an unknown email and incorrect password.
    if (!user) {
        throw new Error('INVALID_CREDENTIALS');
    }

    // STEP 3: Check whether the account is active.
    // is_active = 1 means active; is_active = 0 means inactive.
    if (user.is_active !== 1) {
        throw new Error('ACCOUNT_INACTIVE');
    }

    // STEP 4: Compare the entered password with the stored bcrypt hash.
    // bcrypt.compare() returns true if the password matches.
    const isPasswordValid = await bcrypt.compare(
        password,
        user.password_hash
    );

    // STEP 5: Reject the login if the password is incorrect.
    if (!isPasswordValid) {
        throw new Error('INVALID_CREDENTIALS');
    }
 // STEP 6: Generate a JWT access token.
    // The token contains the user's ID and role.
    // Never include the password or password hash in the token.
    const token = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '1h'
        }
    );

    // STEP 6: Return the authenticated user's safe details.
    // We will add JWT generation in our next step.
    return {
        token,
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
    };
};


// Export the registration function so the Controller can use it.
module.exports = {
    registerUser,
    loginUser
};

