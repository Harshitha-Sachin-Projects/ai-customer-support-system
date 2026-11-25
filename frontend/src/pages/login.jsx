
import { useState } from 'react';
import { loginUser } from '../services/auth.service';
import './Login.css';

function Login({ onLogin ,onShowRegister})  {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Handle login form submission
    const handleLogin = async (event) => {
        event.preventDefault();

        setError('');
        setLoading(true);

        try {
            // Call our backend login API
            const result = await loginUser(email, password);

           // Save the JWT token
            localStorage.setItem('token', result.data.token);
            onLogin(result.data.token);

            // Save basic user information
            localStorage.setItem(
                'user',
                JSON.stringify({
                    id: result.data.id,
                    name: result.data.name,
                    email: result.data.email,
                    role: result.data.role
                })
            );

           

        } catch (error) {
            // Display the error returned by the backend
            setError(
                error.response?.data?.message ||
                'Unable to connect to the server'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h1>Welcome Back!</h1>

                <p className="login-subtitle">
                    Login to your customer support account
                </p>

                <form onSubmit={handleLogin}>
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
                            placeholder="Enter your password"
                            value={password}
                            onChange={(event) =>
                                setPassword(event.target.value)
                            }
                            required
                        />
                    </div>

                    {error && (
                        <p className="login-error">{error}</p>
                    )}

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

               <p className="register-link">
    Don't have an account?{' '}
    <span onClick={onShowRegister}>Register</span>
</p>
            </div>
        </div>
    );
}

export default Login;
