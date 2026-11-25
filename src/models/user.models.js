
// Import the MySQL connection pool from the database configuration.
// The pool allows us to execute database queries without creating
// a new database connection for every request.
const { pool } = require('../config/db');

// Create a new user record in the users table.
// Accepts name, email and passwordHash as input.
const createUser = async ({ name, email, passwordHash }) => {

    // Execute an INSERT query to store the user's details.
    // Using ? placeholders prevents SQL injection by safely
    // passing user-provided values as query parameters.
    const [result] = await pool.execute(
        `INSERT INTO users (name, email, password_hash)
         VALUES (?, ?, ?)`,
        [name, email, passwordHash]
    );

    // Return the automatically generated user ID
    // after successfully inserting the record.
    return result.insertId;
};

// Find an existing user using their email address.
// This function is used during registration to prevent
// multiple accounts from using the same email.
const findUserByEmail = async (email) => {

    // Execute a SELECT query to find a user by email.
    // LIMIT 1 ensures that at most one matching record is returned.
    const [rows] = await pool.execute(
        'SELECT * FROM users WHERE email = ? LIMIT 1',
        [email]
    );

    // Return the first matching user.
    // If no user exists, rows[0] will be undefined.
    return rows[0];
};

// Export the functions so they can be accessed
// by other application layers, such as the User Service.
module.exports = {
    createUser,
    findUserByEmail
};

