
import axios from 'axios';

// Common backend API URL
const API_URL = 'http://localhost:3000/api/auth';

// Send login credentials to the backend
export const loginUser = async (email, password) => {
    const response = await axios.post(`${API_URL}/login`, {
        email,
        password
    });

    return response.data;
};

// Send registration details to the backend
export const registerUser = async (name, email, password) => {
    const response = await axios.post(`${API_URL}/register`, {
        name,
        email,
        password
    });

    return response.data;
};
