
/*
 * Ticket Routes
 *
 * Responsibility:
 * Defines all HTTP endpoints related to ticket management.
 *
 * Authentication middleware ensures that only logged-in
 * users can access these endpoints.
 */

const express = require('express');

// Create an Express router.
const router = express.Router();

// Import ticket controller functions.
const ticketController = require('../controllers/ticket.controller');

// Import existing JWT authentication middleware.
const authMiddleware = require('../middleware/auth.middleware');

/*
 * POST /api/tickets
 *
 * Purpose:
 * Allows an authenticated customer to create a support ticket.
 *
 * Middleware:
 * authMiddleware verifies the JWT and attaches user details
 * to req.user before the controller executes.
 */
router.post(
    '/',
    authMiddleware,
    ticketController.createTicket
);

/*
 * GET /api/tickets/my-tickets
 *
 * Purpose:
 * Retrieves tickets belonging to the logged-in customer.
 *
 * The customer ID is obtained from req.user.id,
 * not from a query parameter or request body.
 */
router.get(
    '/my-tickets',
    authMiddleware,
    ticketController.getMyTickets
);

// Export router so it can be registered in app.js.
module.exports = router;
