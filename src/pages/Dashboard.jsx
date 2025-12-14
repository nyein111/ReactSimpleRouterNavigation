import React from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  console.log('Token Data', token);

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div>
      <h1>This is Dashboard Page</h1>
      <button
        style={{
          width: 100,
          height: 100,
          color: 'green',
          borderWidth: 1,
          borderColor: 'aqua'
        }}
        onClick={logout}>
        logout
      </button>
    </div>
  );
}

export default Dashboard;
