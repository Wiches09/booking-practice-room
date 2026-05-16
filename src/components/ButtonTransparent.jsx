import React from 'react';
import './ButtonTransparent.css';

function Button2({ children, onClick, type = 'button' }) {
  return (
    <button className="custom-button-2" onClick={onClick} type={type}>
      {children}
    </button>
  );
}

export default Button2;