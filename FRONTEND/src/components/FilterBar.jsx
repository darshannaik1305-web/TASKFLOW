import React from 'react';

const FilterBar = ({ 
  status, 
  onStatusChange, 
  priority, 
  onPriorityChange, 
  onRefresh, 
  onClearFilters,
  hasActiveFilters = false,
  disabled = false 
}) => {
  return (
    <div className="filter-bar" style={{ 
      display: 'flex', 
      gap: '1rem', 
      alignItems: 'center', 
      flexWrap: 'wrap',
      width: '100%'
    }}>
      <div className="filter-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <label className="form-label" htmlFor="filter-status" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Status:</label>
        <select
          id="filter-status"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          disabled={disabled}
          className="form-input"
          style={{ width: '140px', padding: '0.5rem 1rem', fontSize: '0.9rem', backgroundColor: 'var(--bg-secondary)' }}
        >
          <option value="">All Statuses</option>
          <option value="TODO">To Do</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
        </select>
      </div>

      <div className="filter-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <label className="form-label" htmlFor="filter-priority" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Priority:</label>
        <select
          id="filter-priority"
          value={priority}
          onChange={(e) => onPriorityChange(e.target.value)}
          disabled={disabled}
          className="form-input"
          style={{ width: '140px', padding: '0.5rem 1rem', fontSize: '0.9rem', backgroundColor: 'var(--bg-secondary)' }}
        >
          <option value="">All Priorities</option>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={onClearFilters}
          disabled={disabled}
          className="btn btn-secondary"
          style={{ 
            padding: '0.5rem 1.25rem', 
            fontSize: '0.9rem',
            borderColor: 'var(--color-danger)',
            color: 'var(--color-danger-light)',
            backgroundColor: 'rgba(239, 68, 68, 0.05)'
          }}
          aria-label="Clear active filters"
        >
          Clear Filters
        </button>
      )}

      <button
        type="button"
        onClick={onRefresh}
        disabled={disabled}
        className="btn btn-secondary flex-center"
        style={{ 
          padding: '0.5rem 1rem', 
          fontSize: '0.9rem', 
          gap: '0.5rem',
          marginLeft: 'auto'
        }}
        aria-label="Refresh tasks list"
      >
        <svg 
          width="14" 
          height="14" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className={disabled ? 'spinner' : ''}
        >
          <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
        </svg>
        <span>Refresh</span>
      </button>
    </div>
  );
};

export default FilterBar;
