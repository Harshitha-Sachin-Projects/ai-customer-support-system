
/*
 * Ticket Service
 *
 * Responsibility:
 * This file contains the business logic for ticket management.
 *
 * It validates ticket information, generates ticket numbers
 * and communicates with the ticket model.
 */

// Import Node.js crypto module to generate unique ticket references.
const crypto = require('crypto');

// Import database operations from the ticket model.
const ticketModel = require('../models/ticket.model');

/*
 * Allowed ticket categories.
 *
 * These values must match the ENUM values defined in MySQL.
 */
const ALLOWED_CATEGORIES = [
    'PAYMENT',
    'ACCOUNT',
    'TECHNICAL',
    'GENERAL'
];

/*
 * Allowed ticket priorities.
 *
 * These values must match the ENUM values defined in MySQL.
 */
const ALLOWED_PRIORITIES = [
    'LOW',
    'MEDIUM',
    'HIGH',
    'URGENT'
];

/*
 * Function: generateTicketNumber()
 *
 * Purpose:
 * Generates a unique, customer-friendly ticket reference.
 *
 * Example:
 * TKT-20261125-A1B2C3
 *
 * Date.now() provides a timestamp component.
 * randomBytes() adds randomness to reduce collision risk.
 */
const generateTicketNumber = () => {

    // Get the current date in YYYYMMDD format.
    const date = new Date()
        .toISOString()
        .slice(0, 10)
        .replace(/-/g, '');

    // Generate a random hexadecimal reference.
    const randomReference = crypto
        .randomBytes(3)
        .toString('hex')
        .toUpperCase();

    // Combine the prefix, date and random reference.
    return `TKT-${date}-${randomReference}`;
};

/*
 * Function: createTicketService()
 *
 * Purpose:
 * Validates the ticket details and creates a new ticket.
 *
 * Parameters:
 * ticketData - Ticket information supplied by the controller.
 * userId     - ID of the authenticated customer.
 *
 * Returns:
 * The newly created ticket's internal database ID
 * and its customer-friendly ticket number.
 */
const createTicketService = async (ticketData, userId) => {

    // Extract ticket information from the request data.
    const {
        subject,
        description,
        category,
        priority
    } = ticketData;

    // Validate that the subject is provided.
    if (
        typeof subject !== 'string' ||
        !subject.trim()
    ) {
        throw new Error('TICKET_SUBJECT_REQUIRED');
    }

    // Validate that the description is provided.
    if (
        typeof description !== 'string' ||
        !description.trim()
    ) {
        throw new Error('TICKET_DESCRIPTION_REQUIRED');
    }

    // Validate subject length against the database column.
    if (subject.trim().length > 200) {
        throw new Error('TICKET_SUBJECT_TOO_LONG');
    }

    // Use GENERAL as the default category if none is provided.
    const selectedCategory = category || 'GENERAL';

    // Check whether the category is supported.
    if (!ALLOWED_CATEGORIES.includes(selectedCategory)) {
        throw new Error('INVALID_TICKET_CATEGORY');
    }

    // Use MEDIUM as the default priority if none is provided.
    const selectedPriority = priority || 'MEDIUM';

    // Check whether the priority is supported.
    if (!ALLOWED_PRIORITIES.includes(selectedPriority)) {
        throw new Error('INVALID_TICKET_PRIORITY');
    }

    // Generate a unique reference for the new ticket.
    const ticketNumber = generateTicketNumber();

    /*
     * Call the model to insert the ticket into MySQL.
     *
     * IMPORTANT:
     * userId comes from the authenticated user,
     * not from the customer's request body.
     */
    const ticketId = await ticketModel.createTicket({

        ticketNumber,

        userId,

        subject: subject.trim(),

        description: description.trim(),

        category: selectedCategory,

        priority: selectedPriority

    });

    // Return the newly created ticket information.
    return {
        id: ticketId,
        ticketNumber,
        subject: subject.trim(),
        description: description.trim(),
        category: selectedCategory,
        priority: selectedPriority,
        status: 'OPEN'
    };
};

/*
 * Function: getCustomerTicketsService()
 *
 * Purpose:
 * Retrieves all tickets belonging to the logged-in customer.
 *
 * Parameter:
 * userId - ID of the authenticated customer.
 *
 * Returns:
 * An array of ticket records.
 */
const getCustomerTicketsService = async (userId) => {

    // Ensure a valid user ID is available.
    if (!userId) {
        throw new Error('USER_ID_REQUIRED');
    }

    // Ask the model to retrieve this customer's tickets.
    const tickets = await ticketModel.getTicketsByUserId(userId);

    // Return the retrieved tickets.
    return tickets;
};

/*
 * Function: getTicketDetailsService()
 *
 * Purpose:
 * Retrieves the complete details of one support ticket.
 *
 * Parameters:
 * ticketId - Internal MySQL ID of the requested ticket.
 * userId   - ID of the authenticated customer.
 *
 * Security:
 * A customer can only retrieve tickets belonging to them.
 *
 * Returns:
 * Complete ticket details if found.
 */
const getTicketDetailsService = async (ticketId, userId) => {

    // Convert the ticket ID into a number.
    const parsedTicketId = Number(ticketId);

    // Validate that the ticket ID is a positive safe integer.
    if (
        !Number.isSafeInteger(parsedTicketId) ||
        parsedTicketId <= 0
    ) {
        throw new Error('INVALID_TICKET_ID');
    }

    // Ensure the authenticated customer ID is available.
    if (!userId) {
        throw new Error('USER_ID_REQUIRED');
    }

    /*
     * Ask the ticket model to retrieve the ticket.
     *
     * The model checks both ticket ID and customer ID.
     * This prevents unauthorized access to another customer's ticket.
     */
    const ticket = await ticketModel.getTicketByIdAndUserId(
        parsedTicketId,
        userId
    );

    // Return an error if the ticket doesn't exist
    // or doesn't belong to the requesting customer.
    if (!ticket) {
        throw new Error('TICKET_NOT_FOUND');
    }

    // Return the complete ticket details.
    return ticket;
};

/*
 * Export service functions for use by the controller.
 */
module.exports = {
    createTicketService,
    getCustomerTicketsService,
    getTicketDetailsService
};
