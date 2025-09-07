// index.js
import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom';

const Home = () => (
  <div>
    <h2>🏠 Home</h2>
    <p>Welcome! Try visiting a product page:</p>
    <Link to="/product/101/Keyboard" style={{ marginRight: '10px' }}>Product 101</Link>
    <Link to="/product/202/Mouse">Product 202</Link>
  </div>
);

const Product = () => {
  const { id, name } = useParams();
  return (
    <div>
      <h2> Product Details</h2>
      <p><strong>ID:</strong> {id}</p>
      <p><strong>Name:</strong> {name}</p>
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>🔀 Multiple Dynamic Routes</h1>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id/:name" element={<Product />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
