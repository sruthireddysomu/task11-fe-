// index.js
import React from 'react';
import ReactDOM from 'react-dom';
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink
} from 'react-router-dom';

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

const Contact = () => (
  <div>
    <h2>📞 Contact</h2>
    <p>Feel free to reach out anytime.</p>
  </div>
);

const Navbar = () => (
  <nav style={{ marginBottom: '20px' }}>
    <NavLink
      to="/"
      style={({ isActive }) => ({
        marginRight: '15px',
        textDecoration: 'none',
        color: isActive ? '#007bff' : '#333',
        fontWeight: isActive ? 'bold' : 'normal',
        borderBottom: isActive ? '2px solid #007bff' : 'none'
      })}
    >
      Home
    </NavLink>
    <NavLink
      to="/about"
      style={({ isActive }) => ({
        marginRight: '15px',
        textDecoration: 'none',
        color: isActive ? '#007bff' : '#333',
        fontWeight: isActive ? 'bold' : 'normal',
        borderBottom: isActive ? '2px solid #007bff' : 'none'
      })}
    >
      About
    </NavLink>
    <NavLink
      to="/contact"
      style={({ isActive }) => ({
        textDecoration: 'none',
        color: isActive ? '#007bff' : '#333',
        fontWeight: isActive ? 'bold' : 'normal',
        borderBottom: isActive ? '2px solid #007bff' : 'none'
      })}
    >
      Contact
    </NavLink>
  </nav>
);

const App = () => {
  return (
    <BrowserRouter>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>🎯 Active Link Highlighting</h1>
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
