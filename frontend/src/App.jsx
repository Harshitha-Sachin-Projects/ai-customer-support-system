import { useState } from 'react';
import './App.css';
import Login from './pages/login';
import Dashboard from './pages/Dashboard';
import Register from './pages/register';
function App() {

    // Check whether a token already exists when the app starts
    const [token, setToken] = useState(
        () => localStorage.getItem('token')
    );
    
    // Called after successful login
    const handleLogin = (newToken) => {
        setToken(newToken);
    };
const [showRegister, setShowRegister] = useState(false);
    return (
    <>
        {token ? (
            <Dashboard />
        ) : showRegister ? (
            <Register onShowLogin={() => setShowRegister(false)} />
        ) : (
            <Login
                onLogin={handleLogin}
                onShowRegister={() => setShowRegister(true)}
            />
        )}
    </>
);
}

export default App;