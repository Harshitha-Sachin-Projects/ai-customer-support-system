
/*
 * Ticket Model
 *
 * Responsibility:
 * This file handles all direct database operations
 * related to customer support tickets.
 *
 * It communicates with MySQL using the database pool.
 */

const { pool } = require('../config/db');

/*
 * Function: createTicket()
 *
 * Purpose:
 * Inserts a new support ticket into the tickets table.
 *
 * Parameters:
 * ticketNumber - Unique reference generated for the ticket.
 * userId       - ID of the customer creating the ticket.
 * subject      - Short title describing the issue.
 * description  - Detailed explanation of the problem.
 * category     - Type of issue (PAYMENT, ACCOUNT, etc.).
 * priority     - Ticket priority (LOW, MEDIUM, HIGH, URGENT).
 *
 * Returns:
 * The auto-generated internal ticket ID from MySQL.
 */
const createTicket = async ({
    ticketNumber,
    userId,
    subject,
    description,
    category,
    priority
}) => {

    // SQL query to insert a new ticket.
    // The question marks are placeholders for parameterized values.
    const query = `
        INSERT INTO tickets (
            ticket_number,
            user_id,
            subject,
            description,
            category,
            priority
        )
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    /*
     * Execute the SQL query.
     *
     * pool.execute() safely passes the values separately
     * instead of directly concatenating them into SQL.
     * This helps prevent SQL injection.
     */
    const [result] = await pool.execute(query, [
        ticketNumber,
        userId,
        subject,
        description,
        category,
        priority
    ]);

    // MySQL automatically generates the ticket's internal ID.
    // Return that ID to the calling service.
    return result.insertId;
};

/*
 * Function: getTicketsByUserId()
 *
 * Purpose:
 * Retrieves all tickets created by a particular customer.
 *
 * Parameter:
 * userId - ID of the logged-in customer.
 *
 * Returns:
 * An array containing the customer's ticket records.
 */
const getTicketsByUserId = async (userId) => {

    // Retrieve only the required ticket details.
    const query = `
        SELECT
            id,
            ticket_number,
            subject,
            description,
            category,
            priority,
            status,
            assigned_to,
            created_at,
            updated_at
        FROM tickets

        -- Return only tickets belonging to this customer.
        WHERE user_id = ?

        -- Display the newest tickets first.
        ORDER BY created_at DESC
    `;

    // Execute the SELECT query using the supplied customer ID.
    const [rows] = await pool.execute(query, [userId]);

    // Return the matching ticket records.
    return rows;
};

/*
 * Export the model functions so they can be used
 * by the ticket service.
 */

/*
 * Function: getTicketByIdAndUserId()
 *
 * Purpose:
 * Retrieves a single ticket using its internal ticket ID
 * and the ID of the customer requesting it.
 *
 * Security:
 * Both ticket ID and user ID must match.
 * This prevents customers from accessing other customers' tickets.
 *
 * Parameters:
 * ticketId - Internal MySQL ID of the ticket.
 * userId   - ID of the logged-in customer.
 *
 * Returns:
 * The matching ticket object, or null if no matching ticket exists.
 */
const getTicketByIdAndUserId = async (ticketId, userId) => {

    // SQL query to retrieve one ticket belonging to the specified customer.
    const query = `
        SELECT
            id,
            ticket_number,
            user_id,
            subject,
            description,
            category,
            priority,
            status,
            assigned_to,
            resolution,
            resolved_at,
            created_at,
            updated_at
        FROM tickets

        -- Both conditions must match for the ticket to be returned.
        WHERE id = ?
        AND user_id = ?

        -- Return only one matching record.
        LIMIT 1
    `;

    // Execute the query using parameterized values.
    const [rows] = await pool.execute(query, [
        ticketId,
        userId
    ]);

    // Return the matching ticket or null if it does not exist
    // or does not belong to the requesting customer.
    return rows.length > 0 ? rows[0] : null;
};

module.exports = {
    createTicket,
    getTicketsByUserId,
    getTicketByIdAndUserId
};
