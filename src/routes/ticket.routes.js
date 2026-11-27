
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

// Import JWT authentication middleware.
const authMiddleware = require('../middleware/auth.middleware');

/*
 * POST /api/tickets
 *
 * Creates a new support ticket.
 */
router.post(
    '/',
    authMiddleware,
    ticketController.createTicket
);

/*
 * GET /api/tickets/my-tickets
 *
 * Retrieves all tickets belonging to the logged-in customer.
 *
 * IMPORTANT:
 * Keep this route before /:ticketId.
 */
router.get(
    '/my-tickets',
    authMiddleware,
    ticketController.getMyTickets
);

/*
 * GET /api/tickets/:ticketId
 *
 * Retrieves one ticket belonging to the logged-in customer.
 */
router.get(
    '/:ticketId',
    authMiddleware,
    ticketController.getTicketDetails
);

// Export router for registration in app.js.
module.exports = router;
