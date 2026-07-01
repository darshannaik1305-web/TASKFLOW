import React from 'react';

const Loader = ({ size = 'medium', color = 'var(--color-primary)', showText = true }) => {
  const getDimensions = () => {
    switch (size) {
      case 'small': return { width: '16px', height: '16px', borderSize: '2px', fontSize: '0.85rem' };
      case 'large': return { width: '48px', height: '48px', borderSize: '4px', fontSize: '1.2rem' };
      default: return { width: '32px', height: '32px', borderSize: '3px', fontSize: '1rem' };
    }
  };

  const dims = getDimensions();

  return (
    <div 
      className="flex-center" 
      style={{ 
        gap: showText ? '0.75rem' : '0', 
        fontFamily: 'var(--font-sans)', 
        color: 'var(--text-secondary)',
        display: 'inline-flex'
      }}
      aria-live="polite"
      aria-busy="true"
    >
      <div 
        className="spinner"
        style={{
          width: dims.width,
          height: dims.height,
          border: `${dims.borderSize} solid rgba(255, 255, 255, 0.1)`,
          borderTop: `${dims.borderSize} solid ${color}`,
          borderRadius: '50%',
        }}
      />
      {showText && (
        <span className="pulsate" style={{ fontSize: dims.fontSize, fontWeight: '500' }}>
          Loading...
        </span>
      )}
    </div>
  );
};

export default Loader;
