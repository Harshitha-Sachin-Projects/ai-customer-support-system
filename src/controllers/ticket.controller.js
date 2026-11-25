
/*
 * Ticket Controller
 *
 * Responsibility:
 * Handles incoming HTTP requests related to tickets.
 *
 * The controller:
 * 1. Reads request data.
 * 2. Calls the appropriate service function.
 * 3. Sends HTTP responses to the client.
 *
 * Business logic stays inside ticket.service.js.
 */

// Import ticket service functions.
const ticketService = require('../services/ticket.service');

/*
 * Controller: createTicket
 *
 * API: POST /api/tickets
 *
 * Purpose:
 * Creates a new support ticket for the logged-in customer.
 */
const createTicket = async (req, res) => {

    try {

        // Get ticket details from the request body.
        const ticketData = req.body || {};

        /*
         * Get the logged-in user's ID from the JWT.
         *
         * auth.middleware.js verifies the token
         * and attaches the decoded user information to req.user.
         *
         * Never trust userId sent by the frontend.
         */
        const userId = req.user.id;

        // Call the service to validate and create the ticket.
        const ticket = await ticketService.createTicketService(
            ticketData,
            userId
        );

        // Send a successful response to the frontend.
        return res.status(201).json({
            success: true,
            message: 'Ticket created successfully',
            data: ticket
        });

    } catch (error) {

        // Handle expected validation errors.
        const validationErrors = {
            TICKET_SUBJECT_REQUIRED: 'Ticket subject is required',
            TICKET_DESCRIPTION_REQUIRED: 'Ticket description is required',
            TICKET_SUBJECT_TOO_LONG: 'Ticket subject cannot exceed 200 characters',
            INVALID_TICKET_CATEGORY: 'Invalid ticket category',
            INVALID_TICKET_PRIORITY: 'Invalid ticket priority',
            USER_ID_REQUIRED: 'User information is required'
        };

        // Return a 400 response for invalid input.
        if (validationErrors[error.message]) {
            return res.status(400).json({
                success: false,
                message: validationErrors[error.message]
            });
        }

        // Log unexpected errors on the backend for debugging.
        console.error('Create ticket error:', error);

        // Do not expose internal error details to the client.
        return res.status(500).json({
            success: false,
            message: 'Unable to create ticket'
        });
    }
};

/*
 * Controller: getMyTickets
 *
 * API: GET /api/tickets/my-tickets
 *
 * Purpose:
 * Retrieves all tickets belonging to the logged-in customer.
 */
const getMyTickets = async (req, res) => {

    try {

        // Get the logged-in user's ID from the verified JWT.
        const userId = req.user.id;

        // Retrieve the customer's tickets through the service.
        const tickets = await ticketService.getCustomerTicketsService(
            userId
        );

        // Return the ticket records.
        return res.status(200).json({
            success: true,
            message: 'Tickets retrieved successfully',
            data: tickets
        });

    } catch (error) {

        // Log unexpected errors for backend debugging.
        console.error('Get customer tickets error:', error);

        // Return a generic error response.
        return res.status(500).json({
            success: false,
            message: 'Unable to retrieve tickets'
        });
    }
};

// Export controller functions for use in ticket.routes.js.
module.exports = {
    createTicket,
    getMyTickets
};
