// index.js
import React from 'react';
import ReactDOM from 'react-dom';
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  Link
} from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    // Simulate login and redirect to Home without keeping history
    navigate('/home', { replace: true });
  };

  return (
    <div>
      <h2>🔐 Login Page</h2>
      <p>Click below to simulate login and redirect:</p>
      <button onClick={handleLogin}>Login & Go to Home</button>
    </div>
  );
};

const Home = () => (
  <div>
    <h2>🏠 Home Page</h2>
    <p>Welcome to the homepage!</p>
    <Link to="/login">Back to Login</Link>
  </div>
);

const App = () => {
  return (
    <BrowserRouter>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>🔀 Replace Navigation Example</h1>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/" element={<Login />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
