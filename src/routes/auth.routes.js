
const express = require('express');

// Import the User Controller.
// The Controller handles the actual registration request.
const userController = require('../controllers/user.controller');

// Create an Express Router instance.
// Router helps us organize API endpoints separately from app.js.
const router = express.Router();

// Registration API
// HTTP Method: POST
// Endpoint: /api/auth/register
// Purpose: Register a new customer account.
router.post('/register', userController.register);
router.post('/login', userController.login);

// Export the router so it can be mounted in app.js.
module.exports = router;
