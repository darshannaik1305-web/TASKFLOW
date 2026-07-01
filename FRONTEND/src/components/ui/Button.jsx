import React from 'react';
import Loader from './Loader';

const Button = ({ loading, disabled, type = 'button', onClick, children }) => {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className="btn btn-primary flex-center"
      style={{ 
        gap: '0.5rem', 
        width: '100%',
        position: 'relative'
      }}
    >
      {loading && (
        <Loader size="small" color="var(--text-primary)" showText={false} />
      )}
      <span>{children}</span>
    </button>
  );
};

export default Button;
