import React from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const loginFunction = () => {
    const fakeToken =
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30';
    localStorage.setItem('token', fakeToken);
    navigate('/dashboard');
  };

  const token = localStorage.getItem('token');

  console.log('token', token);

  return (
    <div>
      <h1>This is login Page</h1>
      <button
        style={{
          width: 100,
          height: 100,
          color: 'green',
          borderWidth: 1,
          borderColor: 'aqua'
        }}
        onClick={loginFunction}>
        Login
      </button>
    </div>
  );
}

export default Login;
