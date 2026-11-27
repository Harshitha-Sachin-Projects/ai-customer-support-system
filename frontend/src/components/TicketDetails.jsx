
import { useEffect, useState } from 'react';
import { getTicketById } from '../services/ticket.service';
import './TicketDetails.css';

function TicketDetails({ ticketId, onBack }) {
    // Stores the selected ticket details returned by the backend.
    const [ticket, setTicket] = useState(null);

    // Tracks whether the API request is still running.
    const [loading, setLoading] = useState(true);

    // Stores any error returned while fetching ticket details.
    const [error, setError] = useState('');

    useEffect(() => {
        // Fetch the selected ticket whenever ticketId changes.
        const fetchTicketDetails = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await getTicketById(ticketId);

                // Our backend response contains the ticket inside data.
                setTicket(response.data);
            } catch (err) {
                console.error('Error fetching ticket details:', err);

                setError(
                    err.response?.data?.message ||
                    'Unable to retrieve ticket details.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchTicketDetails();
    }, [ticketId]);

    // Display a loading message while waiting for the API.
    if (loading) {
        return <div className="ticket-details-message">Loading ticket details...</div>;
    }

    // Display an error if the API request fails.
    if (error) {
        return (
            <div className="ticket-details-message error">
                <p>{error}</p>
                <button onClick={onBack}>Back to Dashboard</button>
            </div>
        );
    }

    // Do not render the details if no ticket was returned.
    if (!ticket) {
        return null;
    }

    // Format database status values for display.
    const formatValue = (value) => {
        if (!value) return 'Not available';

        return value
            .toLowerCase()
            .replaceAll('_', ' ')
            .replace(/\b\w/g, (char) => char.toUpperCase());
    };

    return (
        <div className="ticket-details-container">
            <button className="back-button" onClick={onBack}>
                ← Back to Dashboard
            </button>

            <div className="ticket-details-card">
                <div className="ticket-details-header">
                    <div>
                        <h2>{ticket.subject}</h2>
                        <p>Ticket Number: {ticket.ticket_number}</p>
                    </div>

                    <span className={`status-badge status-${ticket.status.toLowerCase()}`}>
                        {formatValue(ticket.status)}
                    </span>
                </div>

                <div className="ticket-details-grid">
                    <div>
                        <label>Category</label>
                        <p>{formatValue(ticket.category)}</p>
                    </div>

                    <div>
                        <label>Priority</label>
                        <p>{formatValue(ticket.priority)}</p>
                    </div>

                    <div>
                        <label>Created At</label>
                        <p>{new Date(ticket.created_at).toLocaleString()}</p>
                    </div>

                    <div>
                        <label>Assigned To</label>
                        <p>{ticket.assigned_to || 'Not assigned yet'}</p>
                    </div>
                </div>

                <div className="ticket-description">
                    <h3>Description</h3>
                    <p>{ticket.description}</p>
                </div>

                <div className="ticket-resolution">
                    <h3>Resolution</h3>
                    <p>{ticket.resolution || 'No resolution provided yet.'}</p>
                </div>

                {ticket.resolved_at && (
                    <div className="ticket-resolved-date">
                        <label>Resolved At</label>
                        <p>{new Date(ticket.resolved_at).toLocaleString()}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default TicketDetails;
