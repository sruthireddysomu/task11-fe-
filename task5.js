// index.js
import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom';

const Home = () => (
  <div>
    <h2>🏠 Home</h2>
    <p>Welcome! Try visiting <code>/user/123</code> or use the links below.</p>
    <Link to="/user/101" style={{ marginRight: '10px' }}>User 101</Link>
    <Link to="/user/202">User 202</Link>
  </div>
);

const User = () => {
  const { id } = useParams();
  return (
    <div>
      <h2>👤 User Profile</h2>
      <p>User ID: <strong>{id}</strong></p>
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>🔀 Dynamic Route Parameter</h1>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/user/:id" element={<User />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
