import React from 'react';

const SkeletonCard = ({ type = 'task', count = 1 }) => {
  const skeletons = Array.from({ length: count });

  if (type === 'stats') {
    return (
      <div className="stats-container" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
        gap: '1.25rem', 
        width: '100%', 
        marginBottom: '2rem' 
      }}>
        {skeletons.map((_, idx) => (
          <div 
            key={idx} 
            className="stat-card" 
            style={{ 
              height: '108px', 
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxSizing: 'border-box'
            }}
          >
            <div className="skeleton-box" style={{ width: '60%', height: '14px' }} />
            <div className="skeleton-box" style={{ width: '30%', height: '36px' }} />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'users') {
    return (
      <div className="users-skeleton" style={{ width: '100%', marginTop: '1.5rem' }}>
        {/* Desktop View Table Skeleton */}
        <div className="desktop-view">
          <table className="user-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ width: '60px' }}><div className="skeleton-box" style={{ height: '16px', width: '30px' }} /></th>
                <th><div className="skeleton-box" style={{ height: '16px', width: '80px' }} /></th>
                <th><div className="skeleton-box" style={{ height: '16px', width: '120px' }} /></th>
                <th><div className="skeleton-box" style={{ height: '16px', width: '60px' }} /></th>
                <th><div className="skeleton-box" style={{ height: '16px', width: '90px' }} /></th>
                <th style={{ textAlign: 'right' }}><div className="skeleton-box" style={{ height: '16px', width: '60px', marginLeft: 'auto' }} /></th>
              </tr>
            </thead>
            <tbody>
              {skeletons.map((_, idx) => (
                <tr key={idx}>
                  <td><div className="skeleton-box" style={{ width: '32px', height: '32px', borderRadius: '50%' }} /></td>
                  <td><div className="skeleton-box" style={{ width: '65%', height: '16px' }} /></td>
                  <td><div className="skeleton-box" style={{ width: '85%', height: '16px' }} /></td>
                  <td><div className="skeleton-box" style={{ width: '50px', height: '20px', borderRadius: 'var(--radius-full)' }} /></td>
                  <td><div className="skeleton-box" style={{ width: '80px', height: '16px' }} /></td>
                  <td style={{ textAlign: 'right' }}><div className="skeleton-box" style={{ width: '70px', height: '30px', borderRadius: 'var(--radius-md)', marginLeft: 'auto' }} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile View Card Skeleton */}
        <div className="mobile-view" style={{ flexDirection: 'column', gap: '1rem' }}>
          {skeletons.map((_, idx) => (
            <div 
              key={idx} 
              className="glass-card" 
              style={{ 
                maxWidth: 'none', 
                padding: '1.25rem', 
                textAlign: 'left', 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '0.75rem', 
                height: 'auto',
                boxSizing: 'border-box'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div className="skeleton-box" style={{ width: '40px', height: '40px', borderRadius: '50%', flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div className="skeleton-box" style={{ width: '55%', height: '16px', marginBottom: '0.4rem' }} />
                  <div className="skeleton-box" style={{ width: '75%', height: '14px' }} />
                </div>
              </div>
              <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '0.5rem 0', opacity: 0.5 }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="skeleton-box" style={{ width: '60px', height: '20px', borderRadius: 'var(--radius-full)' }} />
                <div className="skeleton-box" style={{ width: '80px', height: '14px' }} />
              </div>
              <div className="skeleton-box" style={{ width: '100%', height: '32px', borderRadius: 'var(--radius-md)', marginTop: '0.5rem' }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Default: Task card skeleton layout matching card boundaries exactly to prevent CLS
  return (
    <div className="task-grid" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '1.5rem',
      width: '100%',
      marginTop: '1.5rem'
    }}>
      {skeletons.map((_, idx) => (
        <div 
          key={idx}
          className="glass-card" 
          style={{ 
            maxWidth: 'none', 
            textAlign: 'left', 
            padding: '1.5rem', 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'space-between',
            height: '243px',
            boxSizing: 'border-box'
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <div className="skeleton-box" style={{ width: '50%', height: '18px' }} />
              <div className="skeleton-box" style={{ width: '20%', height: '18px', borderRadius: 'var(--radius-full)' }} />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.25rem' }}>
              <div className="skeleton-box" style={{ width: '100%', height: '14px' }} />
              <div className="skeleton-box" style={{ width: '90%', height: '14px' }} />
              <div className="skeleton-box" style={{ width: '60%', height: '14px' }} />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div className="skeleton-box" style={{ width: '30%', height: '18px', borderRadius: 'var(--radius-full)' }} />
              <div className="skeleton-box" style={{ width: '40%', height: '14px' }} />
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <div className="skeleton-box" style={{ height: '31px', flex: 1, borderRadius: 'var(--radius-md)' }} />
              <div className="skeleton-box" style={{ height: '31px', flex: 1, borderRadius: 'var(--radius-md)' }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonCard;
