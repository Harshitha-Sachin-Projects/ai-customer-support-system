
/**
 * Database Configuration
 *
 * Creates and manages a MySQL connection pool.
 * Uses mysql2 with Promise support so we can use async/await.
 */

const mysql = require('mysql2/promise');

// Create a reusable MySQL connection pool
const pool = mysql.createPool({

    // Database server hostname
    host: process.env.DB_HOST,

    // Database username
    user: process.env.DB_USER,

    // Database password
    password: process.env.DB_PASSWORD,

    // Database name
    database: process.env.DB_NAME,

    // Database server port
    port: process.env.DB_PORT,

    // Wait when all available connections are busy
    waitForConnections: true,

    // Maximum number of simultaneous database connections
    connectionLimit: 10,

    // Unlimited number of requests can wait in the queue
    queueLimit: 0
});

/**
 * Checks whether the application can connect to MySQL.
 *
 * Gets a connection from the pool and releases it after
 * confirming that the connection is successful.
 */
const connectDB = async () => {
    try {

        // Get an available connection from the pool
        const connection = await pool.getConnection();

        console.log("MySQL connected successfully!");

        // Release the connection back to the pool
        connection.release();

    } catch (error) {

        // Log the connection error and propagate it to the caller
        console.error("MySQL connection failed:", error.message);

        throw error;
    }
};

// Export the pool and connection verification function
module.exports = {
    pool,
    connectDB
};
