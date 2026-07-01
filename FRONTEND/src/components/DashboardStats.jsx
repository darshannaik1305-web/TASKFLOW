import React from 'react';
import AnimatedNumber from './ui/AnimatedNumber';
import SkeletonCard from './ui/SkeletonCard';

const DashboardStats = ({ stats = { total: 0, todo: 0, inProgress: 0, completed: 0 }, loading = false }) => {
  if (loading) {
    return <SkeletonCard type="stats" count={4} />;
  }

  return (
    <div className="stats-container" style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
      gap: '1.25rem', 
      width: '100%', 
      marginBottom: '2rem' 
    }}>
      {/* Total Tasks */}
      <div className="stat-card" style={{ borderLeft: '3px solid var(--text-secondary)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="stat-label">Total Tasks</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
            <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
          </svg>
        </div>
        <span className="stat-value" style={{ color: 'var(--text-primary)' }}>
          <AnimatedNumber value={stats.total} />
        </span>
      </div>

      {/* To Do */}
      <div className="stat-card" style={{ borderLeft: '3px solid var(--color-primary)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="stat-label">To Do</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v8M8 12h8" />
          </svg>
        </div>
        <span className="stat-value" style={{ color: 'var(--color-primary)' }}>
          <AnimatedNumber value={stats.todo} />
        </span>
      </div>

      {/* In Progress */}
      <div className="stat-card" style={{ borderLeft: '3px solid var(--color-warning)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="stat-label">In Progress</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-warning)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
          </svg>
        </div>
        <span className="stat-value" style={{ color: 'var(--color-warning)' }}>
          <AnimatedNumber value={stats.inProgress} />
        </span>
      </div>

      {/* Completed */}
      <div className="stat-card" style={{ borderLeft: '3px solid var(--color-success)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="stat-label">Completed</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <span className="stat-value" style={{ color: 'var(--color-success)' }}>
          <AnimatedNumber value={stats.completed} />
        </span>
      </div>
    </div>
  );
};

export default DashboardStats;
