import React from 'react';
import Loader from './ui/Loader';

const SearchBar = ({ value, onChange, loading = false }) => {
  const handleClear = () => {
    onChange('');
  };

  return (
    <div className="search-bar-container" style={{ 
      position: 'relative', 
      flex: 1, 
      display: 'flex', 
      alignItems: 'center' 
    }}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search tasks by title..."
        className="form-input"
        style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
        aria-label="Search tasks by title"
      />
      
      {/* Search Icon / Spinner */}
      <div style={{ position: 'absolute', left: '0.85rem', display: 'flex', alignItems: 'center' }}>
        {loading ? (
          <Loader size="small" color="var(--color-primary)" showText={false} />
        ) : (
          <svg 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="var(--text-muted)" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        )}
      </div>

      {/* Clear Button */}
      {value && !loading && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search query"
          style={{
            position: 'absolute',
            right: '0.85rem',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            fontSize: '1.15rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 0,
          }}
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default SearchBar;
