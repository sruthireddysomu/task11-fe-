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
    <p>This app demonstrates a simple navbar with routing.</p>
  </div>
);

const Contact = () => (
  <div>
    <h2>Contact</h2>
    <p>Feel free to reach out anytime.</p>
  </div>
);

const Navbar = () => (
  <nav style={{ marginBottom: '20px' }}>
    <Link to="/" style={{ marginRight: '15px' }}>Home</Link>
    <Link to="/about" style={{ marginRight: '15px' }}>About</Link>
    <Link to="/contact">Contact</Link>
  </nav>
);

const App = () => {
  return (
    <BrowserRouter>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>🧭 Navbar with Routes</h1>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
