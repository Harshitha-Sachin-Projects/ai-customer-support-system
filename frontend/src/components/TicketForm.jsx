
import { useState } from 'react';
import { createTicket } from '../services/ticket.service';
import './TicketForm.css';

function TicketForm({ onTicketCreated, onCancel }) {

    // Store the values entered by the customer.
    const [formData, setFormData] = useState({
        subject: '',
        description: '',
        category: 'GENERAL',
        priority: 'MEDIUM'
    });

    // Track form submission and API errors.
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Update the relevant field whenever the customer types or selects a value.
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    // Submit the form and create a ticket through our backend API.
    const handleSubmit = async (event) => {
        event.preventDefault();

        setLoading(true);
        setError('');

        try {
            // Send ticket details to POST /api/tickets.
            const response = await createTicket(formData);

            // Notify the Dashboard that ticket creation succeeded.
            onTicketCreated(response);

        } catch (err) {

            // Display the validation or server error returned by the backend.
            setError(
                err.response?.data?.message ||
                'Unable to create ticket. Please try again.'
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="ticket-form-section">

            <h2>Create Support Ticket</h2>
            <p>Describe your issue and our support team will assist you.</p>

            <form onSubmit={handleSubmit}>

                {/* Ticket subject */}
                <div className="form-group">
                    <label htmlFor="subject">Subject</label>

                    <input
                        id="subject"
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Enter ticket subject"
                        maxLength={200}
                        required
                    />
                </div>

                {/* Detailed description of the issue */}
                <div className="form-group">
                    <label htmlFor="description">Description</label>

                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Explain your issue in detail"
                        rows={5}
                        required
                    />
                </div>

                {/* Ticket category supported by our backend */}
                <div className="form-group">
                    <label htmlFor="category">Category</label>

                    <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                    >
                        <option value="GENERAL">General</option>
                        <option value="PAYMENT">Payment</option>
                        <option value="ACCOUNT">Account</option>
                        <option value="TECHNICAL">Technical</option>
                    </select>
                </div>

                {/* Customer-selected ticket priority */}
                <div className="form-group">
                    <label htmlFor="priority">Priority</label>

                    <select
                        id="priority"
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                    >
                        <option value="LOW">Low</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HIGH">High</option>
                        <option value="URGENT">Urgent</option>
                    </select>
                </div>

                {/* Display an error if ticket creation fails */}
                {error && (
                    <p className="form-error">{error}</p>
                )}

                {/* Form actions */}
                <div className="form-actions">

                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Cancel
                    </button>

                    <button type="submit" disabled={loading}>
                        {loading ? 'Creating...' : 'Submit Ticket'}
                    </button>

                </div>

            </form>

        </section>
    );
}

export default TicketForm;
