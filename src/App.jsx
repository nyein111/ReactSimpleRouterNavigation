import React from 'react';
import { Routes, Link, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import ContactPage from './pages/ContactPage';
import HomePage from './pages/HomePage';
import Login from './pages/Login';
import ProtectRoute from './routes/ProctectRoute';
import Dashboard from './pages/Dashboard';
import ProtectRouteAuth from './routes/ProtectRouteAuth';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <Routes>
      <Route
        path='/'
        element={
          <ProtectRouteAuth>
            <Login />
          </ProtectRouteAuth>
        }
      />

      <Route
        path='/dashboard'
        element={
          <ProtectRoute>
            <Dashboard />
          </ProtectRoute>
        }
      />

      <Route
        path='/data/profile'
        element={
          <ProtectRoute>
            <ProfilePage />
          </ProtectRoute>
        }
      />
    </Routes>
  );
}

export default App;

{
  /* Meanu for browser
      <nav>
        <Link to='/'></Link>
        <Link to='/home'></Link>
        <Link to='/contact'></Link>
      </nav> */
}

{
  /* Routes from File */
}
{
  /* <Routes>
        {token ? (
          <Route
            path='/'
            element={<LoginPage />}
          />
        ) : (
          <Route
            path='/home'
            element={<HomePage />}
          />
        )}
        <Route
          path='/contact'
          element={<ContactPage />}
        />
      </Routes> */
}
