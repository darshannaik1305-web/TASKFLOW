import React, { useEffect, useRef } from 'react';
import Button from './Button';

const ConfirmModal = ({ 
  isOpen, 
  title = 'Are you sure?', 
  message = 'This action cannot be undone.', 
  confirmText = 'Confirm', 
  cancelText = 'Cancel', 
  onConfirm, 
  onCancel, 
  loading = false 
}) => {
  const modalRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    // Focus the cancel button automatically on open (safe default for destructive actions)
    const cancelButton = modalRef.current?.querySelector('.btn-secondary');
    if (cancelButton) {
      const timer = setTimeout(() => {
        cancelButton.focus();
      }, 50);
      return () => clearTimeout(timer);
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCancel();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        const activeFocusables = Array.from(focusableElements).filter(
          (el) => !el.disabled && el.getAttribute('tabindex') !== '-1'
        );

        if (activeFocusables.length === 0) return;

        const firstElement = activeFocusables[0];
        const lastElement = activeFocusables[activeFocusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay flex-center" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <div 
        className="modal-container" 
        style={{ maxWidth: '400px', width: '90%', outline: 'none' }}
        ref={modalRef}
        tabIndex="-1"
      >
        <h3 id="confirm-title" className="heading-lg" style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
          {title}
        </h3>
        <p className="text-lead" style={{ fontSize: '0.95rem', marginBottom: '2rem', textAlign: 'left', color: 'var(--text-secondary)' }}>
          {message}
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={onCancel}
            disabled={loading}
          >
            {cancelText}
          </button>
          <div style={{ minWidth: '100px' }}>
            <Button 
              type="button" 
              loading={loading} 
              disabled={loading} 
              onClick={onConfirm}
            >
              {confirmText}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
