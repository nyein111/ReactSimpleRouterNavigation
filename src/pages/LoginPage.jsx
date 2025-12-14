import React from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const navgiate = useNavigate();
  return (
    <div>
      <h1>This is Login Page</h1>
      <button
        style={{
          width: 100,
          height: 100,
          color: 'green',
          borderWidth: 1,
          borderColor: 'aqua'
        }}
        onClick={() => navgiate('/home')}>
        <p>Click to Contact</p>
      </button>
    </div>
  );
}

export default LoginPage;
