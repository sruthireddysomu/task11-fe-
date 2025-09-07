// index.js
import React from 'react';
import ReactDOM from 'react-dom';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation
} from 'react-router-dom';

const useQuery = () => {
  return new URLSearchParams(useLocation().search);
};

const SearchPage = () => {
  const query = useQuery();
  const searchTerm = query.get('search');

  return (
    <div>
      <h2>🔍 Search Page</h2>
      {searchTerm ? (
        <p>Showing results for: <strong>{searchTerm}</strong></p>
      ) : (
        <p>No search term provided.</p>
      )}
    </div>
  );
};

const Home = () => (
  <div>
    <h2>🏠 Home</h2>
    <p>Try navigating with a query:</p>
    <Link to="/search?search=react">Search for "react"</Link>
  </div>
);

const App = () => {
  return (
    <BrowserRouter>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>🔗 Query Parameters Example</h1>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
