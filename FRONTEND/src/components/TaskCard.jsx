import React from 'react';
import { formatDate } from '../utils/dateFormatter';

const TaskCard = ({ task, onEdit, onDelete, disabled = false }) => {
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'TODO': return 'badge-todo';
      case 'IN_PROGRESS': return 'badge-progress';
      case 'COMPLETED': return 'badge-completed';
      default: return '';
    }
  };

  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'LOW': return 'badge-low';
      case 'MEDIUM': return 'badge-medium';
      case 'HIGH': return 'badge-high';
      default: return '';
    }
  };

  return (
    <div className="task-card glass-card" style={{ 
      maxWidth: 'none', 
      textAlign: 'left', 
      padding: '1.5rem', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'space-between',
      height: '100%' 
    }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <h4 style={{ fontSize: '1.15rem', fontWeight: '600', color: 'var(--text-primary)', wordBreak: 'break-word', margin: 0 }}>
            {task.title}
          </h4>
          <span className={`badge ${getPriorityBadgeClass(task.priority)}`}>
            {task.priority}
          </span>
        </div>
        
        <p className="text-lead" style={{ 
          fontSize: '0.9rem', 
          lineHeight: '1.5', 
          marginBottom: '1.25rem',
          color: 'var(--text-secondary)',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word'
        }}>
          {task.description || 'No description provided.'}
        </p>
      </div>

      <div>
        <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '1rem 0', opacity: 0.5 }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', fontSize: '0.85rem' }}>
          <span className={`badge ${getStatusBadgeClass(task.status)}`}>
            {task.status.replace('_', ' ')}
          </span>
          <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            {formatDate(task.dueDate)}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button 
            className="btn btn-secondary flex-center" 
            style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', flex: 1, gap: '0.35rem' }}
            onClick={() => onEdit(task)}
            disabled={disabled}
            aria-label={`Edit task: ${task.title}`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            <span>Edit</span>
          </button>
          <button 
            className="btn flex-center" 
            style={{ 
              padding: '0.5rem 1rem', 
              fontSize: '0.85rem', 
              flex: 1, 
              backgroundColor: 'rgba(239, 68, 68, 0.1)', 
              color: 'var(--color-danger)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              gap: '0.35rem'
            }}
            onClick={() => onDelete(task.id)}
            disabled={disabled}
            aria-label={`Delete task: ${task.title}`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              <line x1="10" y1="11" x2="10" y2="17" />
              <line x1="14" y1="11" x2="14" y2="17" />
            </svg>
            <span>Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
