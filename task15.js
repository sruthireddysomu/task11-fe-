// index.js
import React from 'react';
import ReactDOM from 'react-dom';
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from 'react-router-dom';
import ScrollToTop from './ScrollToTop';

const Home = () => (
  <div style={{ height: '150vh' }}>
    <h2>🏠 Home</h2>
    <p>Scroll down and navigate to About to see scroll reset.</p>
    <Link to="/about">Go to About</Link>
  </div>
);

const About = () => (
  <div style={{ height: '150vh' }}>
    <h2>📘 About</h2>
    <p>This page also has scrollable height.</p>
    <Link to="/">Back to Home</Link>
  </div>
);

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>🔝 Scroll to Top on Route Change</h1>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
