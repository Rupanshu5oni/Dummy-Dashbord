import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Dummy user
  const DUMMY_USER = {
    email: 'intern@example.com',
    password: 'password123'
  };

  const handleLogin = () => {
    // Compare against dummy user
    if (email === DUMMY_USER.email && password === DUMMY_USER.password) {
      setError('');
      navigate('/'); // go to dashboard
    } else {
      setError('Invalid credentials! Try intern@example.com / password123');
    }
  };

  return (
    <div className="container">
      <h2>Intern Portal Login</h2>
      <input
        placeholder="Email"
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      {error && <div style={{ color: "#c0392b", marginBottom: "1rem" }}>{error}</div>}
      <button onClick={handleLogin}>Login (Dummy)</button>
      <p>
        <Link to="/">Go to Dashboard</Link>
      </p>
      <p>
        <small style={{color:'#888'}}>Try: <b>intern@example.com</b> / <b>password123</b></small>
      </p>
    </div>
  );
}

export default LoginPage;
