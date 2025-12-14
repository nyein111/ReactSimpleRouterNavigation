import React from 'react';
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const navgiate = useNavigate();
  return (
    <div>
      <h1> This is Home Page</h1>
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'center'
        }}>
        <button
          style={{
            width: 100,
            height: 100,
            color: 'green',
            borderWidth: 1,
            borderColor: 'aqua',
            marginRight: 20
          }}
          onClick={() => navgiate('/contact')}>
          <p>Click to Contact</p>
        </button>
        <button
          style={{
            width: 100,
            height: 100,
            color: 'green',
            borderWidth: 1,
            borderColor: 'aqua'
          }}
          onClick={() => navgiate('/')}>
          <p>Back</p>
        </button>
      </div>
      <p>This is ok</p>
    </div>
  );
}

export default HomePage;
