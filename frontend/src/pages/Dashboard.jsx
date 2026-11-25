
import './Dashboard.css';

function Dashboard() {

    // Retrieve logged-in customer details
    const storedUser = localStorage.getItem('user');
    const user = storedUser ? JSON.parse(storedUser) : null;

    // Handle logout
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        // Redirect to login
        window.location.href = '/';
    };

    // Temporary ticket data for dashboard UI
    const tickets = [
        {
            id: 'TKT-001',
            subject: 'Unable to complete payment',
            status: 'Open',
            priority: 'High',
            date: '25 Nov 2026'
        },
        {
            id: 'TKT-002',
            subject: 'Account verification issue',
            status: 'In Progress',
            priority: 'Medium',
            date: '24 Nov 2026'
        },
        {
            id: 'TKT-003',
            subject: 'Password reset request',
            status: 'Resolved',
            priority: 'Low',
            date: '23 Nov 2026'
        }
    ];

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

                    <a href="#create-ticket">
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

                {/* Header */}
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
                        <p>3</p>
                    </div>

                    <div className="stat-card">
                        <h3>Open Tickets</h3>
                        <p>1</p>
                    </div>

                    <div className="stat-card">
                        <h3>In Progress</h3>
                        <p>1</p>
                    </div>

                    <div className="stat-card">
                        <h3>Resolved</h3>
                        <p>1</p>
                    </div>

                </section>

                {/* Recent tickets */}
                <section className="tickets-section" id="tickets">

                    <div className="section-header">
                        <h2>Recent Tickets</h2>
                        <button>Create Ticket</button>
                    </div>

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
                                    <td>{ticket.id}</td>
                                    <td>{ticket.subject}</td>
                                    <td>{ticket.status}</td>
                                    <td>{ticket.priority}</td>
                                    <td>{ticket.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                </section>

            </main>

        </div>
    );
}

export default Dashboard;
