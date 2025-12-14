import React from 'react';
import { useNavigate } from 'react-router-dom';

function ContactPage() {
  const navgiate = useNavigate();
  return (
    <div>
      <h1>This is Contact Page</h1>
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
            borderColor: 'aqua'
          }}
          onClick={() => navgiate('/home')}>
          <p>Back</p>
        </button>
      </div>
    </div>
  );
}

export default ContactPage;
