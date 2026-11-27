
import { useEffect, useState } from 'react';
import './Dashboard.css';

import { getMyTickets } from '../services/ticket.service';
import TicketForm from '../components/TicketForm';
import TicketDetails from '../components/TicketDetails';
function Dashboard() {

    // Retrieve logged-in customer details.
    const storedUser = localStorage.getItem('user');
    const user = storedUser ? JSON.parse(storedUser) : null;

    // Store tickets fetched from the backend.
    const [tickets, setTickets] = useState([]);

    // Track API loading state.
    const [loading, setLoading] = useState(true);

    // Store API error messages.
    const [error, setError] = useState('');

    // Control whether the Create Ticket form is visible.
    const [showCreateForm, setShowCreateForm] = useState(false);

    // Trigger ticket fetching again when this value changes.
    const [refreshCount, setRefreshCount] = useState(0);
    // Store the internal database ID of the ticket selected by the customer.
    // When this value is set, we display the Ticket Details component.
    const [selectedTicketId, setSelectedTicketId] = useState(null);
    /**
     * Fetch tickets belonging to the logged-in customer.
     */
    useEffect(() => {

        const fetchTickets = async () => {

            try {
                setLoading(true);
                setError('');

                // Fetch tickets through our ticket service.
                const response = await getMyTickets();

                // Update the Dashboard with actual database records.
                setTickets(response.data || []);

            } catch (err) {

                setError(
                    err.response?.data?.message ||
                    'Unable to load tickets. Please try again.'
                );

            } finally {
                setLoading(false);
            }
        };

        fetchTickets();

    }, [refreshCount]);

    /**
     * Handle logout.
     */
    const handleLogout = () => {

        localStorage.removeItem('token');
        localStorage.removeItem('user');

        window.location.href = '/';
    };

    /**
     * Called after a ticket is successfully created.
     *
     * Close the form and increase refreshCount.
     * Changing refreshCount triggers useEffect again,
     * which fetches the latest tickets from the backend.
     */
    const handleTicketCreated = () => {

        setShowCreateForm(false);

        setRefreshCount((count) => count + 1);
    };

    // Calculate ticket statistics from actual ticket data.
    const totalTickets = tickets.length;

    const openTickets = tickets.filter(
        (ticket) => ticket.status === 'OPEN'
    ).length;

    const inProgressTickets = tickets.filter(
        (ticket) => ticket.status === 'IN_PROGRESS'
    ).length;

    const resolvedTickets = tickets.filter(
        (ticket) => ticket.status === 'RESOLVED'
    ).length;

    // Convert database values into readable labels.
    const formatStatus = (status) => {

        return status
            .toLowerCase()
            .split('_')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    // Format database dates for display.
    const formatDate = (date) => {

        if (!date) {
            return '-';
        }

        return new Date(date).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    };

    return (
        <div className="dashboard-container">

            {/* Sidebar navigation */}
            <aside className="dashboard-sidebar">

                <h2>AI Support</h2>

                <nav>
                    <a href="#dashboard" className="active">
                        Dashboard
                    </a>

                    <a href="#tickets">
                        My Tickets
                    </a>

                    <a
                        href="#create-ticket"
                        onClick={() => setShowCreateForm(true)}
                    >
                        Create Ticket
                    </a>

                    <a href="#ai-assistant">
                        AI Assistant
                    </a>
                </nav>

                <button onClick={handleLogout}>
                    Logout
                </button>

            </aside>

            {/* Main dashboard content */}
            <main className="dashboard-main">
                {/* Display selected ticket details instead of the dashboard */}
                {selectedTicketId !== null ? (
                    <TicketDetails
                        ticketId={selectedTicketId}
                        onBack={() => setSelectedTicketId(null)}
                    />
                ) : (
                    <>
                        {/* Dashboard header */}
                        <header className="dashboard-header">
                            <div>
                                <h1>Dashboard</h1>
                                <p>Welcome back, {user?.name || 'Customer'}!</p>
                            </div>
                        </header>

                        {/* Ticket summary cards */}
                        <section className="dashboard-stats">

                            <div className="stat-card">
                                <h3>Total Tickets</h3>
                                <p>{totalTickets}</p>
                            </div>

                            <div className="stat-card">
                                <h3>Open Tickets</h3>
                                <p>{openTickets}</p>
                            </div>

                            <div className="stat-card">
                                <h3>In Progress</h3>
                                <p>{inProgressTickets}</p>
                            </div>

                            <div className="stat-card">
                                <h3>Resolved</h3>
                                <p>{resolvedTickets}</p>
                            </div>

                        </section>

                        {/* Create Ticket form */}
                        {showCreateForm && (
                            <div id="create-ticket">
                                <TicketForm
                                    onTicketCreated={handleTicketCreated}
                                    onCancel={() => setShowCreateForm(false)}
                                />
                            </div>
                        )}

                        {/* Recent tickets */}
                        <section className="tickets-section" id="tickets">

                            <div className="section-header">

                                <h2>Recent Tickets</h2>

                                <button
                                    onClick={() => setShowCreateForm(true)}
                                >
                                    Create Ticket
                                </button>

                            </div>

                            {/* Loading state */}
                            {loading && (
                                <p>Loading your tickets...</p>
                            )}

                            {/* Error state */}
                            {!loading && error && (
                                <div>
                                    <p>{error}</p>

                                    <button
                                        onClick={() => setRefreshCount((count) => count + 1)}
                                    >
                                        Retry
                                    </button>
                                </div>
                            )}

                            {/* Empty state */}
                            {!loading && !error && tickets.length === 0 && (
                                <p>You haven't created any support tickets yet.</p>
                            )}

                            {/* Ticket table */}
                            {!loading && !error && tickets.length > 0 && (

                                <table>
                                    <thead>
                                        <tr>
                                            <th>Ticket ID</th>
                                            <th>Subject</th>
                                            <th>Status</th>
                                            <th>Priority</th>
                                            <th>Date</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {tickets.map((ticket) => (

                                            <tr key={ticket.id}>
                                                <td>
                                                    <button
                                                        className="ticket-number-link"
                                                        onClick={() => setSelectedTicketId(ticket.id)}
                                                    >
                                                        {ticket.ticket_number}
                                                    </button>
                                                </td>
                                                <td>{ticket.subject}</td>
                                                {/* Ticket status badge */}
                                                <td>
                                                    <span className={`status-badge status-${ticket.status.toLowerCase()}`}>
                                                        {formatStatus(ticket.status)}
                                                    </span>
                                                </td>

                                                {/* Ticket priority badge */}
                                                <td>
                                                    <span className={`priority-badge priority-${ticket.priority.toLowerCase()}`}>
                                                        {formatStatus(ticket.priority)}
                                                    </span>
                                                </td>
                                                <td>{formatDate(ticket.created_at)}</td>
                                            </tr>

                                        ))}
                                    </tbody>
                                </table>

                            )}

                        </section>

                    </>
                )}
            </main>

        </div>
    );
}

export default Dashboard;
