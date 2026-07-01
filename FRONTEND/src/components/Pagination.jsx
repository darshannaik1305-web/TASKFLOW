import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange, disabled = false }) => {
  if (totalPages <= 1) return null;

  return (
    <div className="pagination flex-center" style={{ gap: '1rem', marginTop: '2.5rem', width: '100%' }}>
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 0 || disabled}
        className="btn btn-secondary"
        style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
      >
        Previous
      </button>

      <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
        Page <strong>{currentPage + 1}</strong> of {totalPages}
      </span>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages - 1 || disabled}
        className="btn btn-secondary"
        style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
