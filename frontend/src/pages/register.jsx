
import { useState } from 'react';
import { registerUser } from '../services/auth.service';
import './Register.css';

function Register({ onShowLogin }) {

    // Store the values entered by the customer
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Manage API error and loading state
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Handle registration form submission
    const handleRegister = async (event) => {
        event.preventDefault();

        setError('');

        // Check whether both passwords match
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);

        try {
            // Call backend registration API
            const result = await registerUser(name, email, password);

            alert(result.message || 'Registration successful!');

            // Return to Login page after registration
            onShowLogin();

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to connect to the server'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-container">
            <div className="register-card">

                <h1>Create Account</h1>

                <p className="register-subtitle">
                    Join our customer support platform
                </p>

                <form onSubmit={handleRegister}>

                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>

                        <input
                            type="text"
                            id="name"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(event) =>
                                setName(event.target.value)
                            }
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>

                        <input
                            type="email"
                            id="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(event) =>
                                setEmail(event.target.value)
                            }
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>

                        <input
                            type="password"
                            id="password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(event) =>
                                setPassword(event.target.value)
                            }
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword">
                            Confirm Password
                        </label>

                        <input
                            type="password"
                            id="confirmPassword"
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(event) =>
                                setConfirmPassword(event.target.value)
                            }
                            required
                        />
                    </div>

                    {error && (
                        <p className="register-error">{error}</p>
                    )}

                    <button
                        type="submit"
                        className="register-button"
                        disabled={loading}
                    >
                        {loading ? 'Creating account...' : 'Register'}
                    </button>

                </form>

                <p className="login-link">
                    Already have an account?{' '}
                    <span onClick={onShowLogin}>
                        Login
                    </span>
                </p>

            </div>
        </div>
    );
}

export default Register;
