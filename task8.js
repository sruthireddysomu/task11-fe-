// index.js
import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

const Home = () => (
  <div>
    <h2>🏠 Home</h2>
    <p>Welcome to the homepage!</p>
  </div>
);

const About = () => (
  <div>
    <h2>📘 About</h2>
    <p>This is the about section of the app.</p>
  </div>
);

const NotFound = () => (
  <div>
    <h2>🚫 404 - Page Not Found</h2>
    <p>The page you're looking for doesn't exist.</p>
    <Link to="/">Go back to Home</Link>
  </div>
);

const Navbar = () => (
  <nav style={{ marginBottom: '20px' }}>
    <Link to="/" style={{ marginRight: '15px' }}>Home</Link>
    <Link to="/about">About</Link>
  </nav>
);

const App = () => {
  return (
    <BrowserRouter>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>🧭 React Router with 404 Page</h1>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
