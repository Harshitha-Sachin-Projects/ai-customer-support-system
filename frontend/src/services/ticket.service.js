
import axios from 'axios';

// Backend ticket API base URL.
const API_URL = 'http://localhost:3000/api/tickets';

// Fetch tickets belonging to the logged-in customer.
export const getMyTickets = async () => {

    // Retrieve JWT token stored during login.
    const token = localStorage.getItem('token');

    // Send authenticated GET request to backend.
    const response = await axios.get(`${API_URL}/my-tickets`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    // Return backend response.
    return response.data;
};

// Create a new support ticket.
export const createTicket = async (ticketData) => {

    // Retrieve JWT token stored during login.
    const token = localStorage.getItem('token');

    // Send authenticated POST request to backend.
    const response = await axios.post(API_URL, ticketData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};
// Fetch the details of one ticket using its internal database ID.
export const getTicketById = async (ticketId) => {
    // Retrieve the JWT token saved after customer login.
    const token = localStorage.getItem('token');

    // Send an authenticated request to fetch the selected ticket.
    const response = await axios.get(`${API_URL}/${ticketId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};