// index.js
import React from 'react';
import ReactDOM from 'react-dom';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate
} from 'react-router-dom';

const Home = () => (
  <div>
    <h2>🏠 Home</h2>
    <p>Welcome to the homepage!</p>
    <Link to="/about">Go to About</Link>
  </div>
);

const About = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h2>📘 About</h2>
      <p>This is the About page.</p>
      <button onClick={() => navigate(-1)}>🔙 Go Back</button>
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>🔀 Go Back Navigation Example</h1>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
