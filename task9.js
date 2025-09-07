// index.js
import React from 'react';
import ReactDOM from 'react-dom';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Outlet,
  Navigate
} from 'react-router-dom';

const Home = () => (
  <div>
    <h2>🏠 Home</h2>
    <p>Welcome to the homepage!</p>
    <Link to="/dashboard">Go to Dashboard</Link>
  </div>
);

const Dashboard = () => (
  <div>
    <h2>📊 Dashboard</h2>
    <nav style={{ marginBottom: '20px' }}>
      <Link to="profile" style={{ marginRight: '15px' }}>Profile</Link>
      <Link to="settings">Settings</Link>
    </nav>
    <Outlet />
  </div>
);

const Profile = () => (
  <div>
    <h3>👤 Profile</h3>
    <p>This is your profile section.</p>
  </div>
);

const Settings = () => (
  <div>
    <h3>⚙️ Settings</h3>
    <p>Adjust your preferences here.</p>
  </div>
);

const NotFound = () => (
  <div>
    <h2>🚫 404 - Page Not Found</h2>
    <Link to="/">Go back to Home</Link>
  </div>
);

const App = () => {
  return (
    <BrowserRouter>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>🧭 Nested Routes Example</h1>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />}>
            <Route index element={<Navigate to="profile" replace />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
