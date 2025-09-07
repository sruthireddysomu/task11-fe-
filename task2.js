// index.js
import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

const Home = () => (
  <div>
    <h2>🏠 Home Page</h2>
    <p>Welcome to the homepage. Explore and enjoy!</p>
  </div>
);

const About = () => (
  <div>
    <h2>📘 About Page</h2>
    <p>This app demonstrates simple routing using React Router.</p>
  </div>
);

const App = () => {
  return (
    <BrowserRouter>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>🔀 Simple Routes Example</h1>
        <nav style={{ marginBottom: '20px' }}>
          <Link to="/" style={{ marginRight: '10px' }}>Home</Link>
          <Link to="/about">About</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
