import React from 'react';

const EmptyState = ({ 
  title = "You're all set!", 
  message = "Create your first task and start organizing your work.", 
  buttonText, 
  onButtonClick 
}) => {
  return (
    <div 
      className="flex-center" 
      style={{ 
        flexDirection: 'column', 
        padding: '3.5rem 2rem', 
        textAlign: 'center', 
        border: '1px dashed var(--border-color)', 
        borderRadius: 'var(--radius-md)', 
        backgroundColor: 'rgba(30, 41, 59, 0.3)',
        width: '100%',
        maxWidth: '600px',
        margin: '2rem auto'
      }}
    >
      {/* Premium SVG Icon */}
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1.5rem', opacity: 0.6 }}>
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
      
      <h3 className="heading-lg" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{title}</h3>
      <p className="text-lead" style={{ fontSize: '0.95rem', marginBottom: '1.5rem', maxWidth: '400px' }}>{message}</p>
      
      {buttonText && onButtonClick && (
        <button className="btn btn-primary" onClick={onButtonClick}>
          {buttonText}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
