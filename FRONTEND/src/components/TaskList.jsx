import React from 'react';
import TaskCard from './TaskCard';
import EmptyState from './ui/EmptyState';
import SkeletonCard from './ui/SkeletonCard';

const TaskList = ({ 
  tasks = [], 
  loading = false, 
  onEdit, 
  onDelete, 
  disabled = false,
  emptyTitle,
  emptyMessage,
  emptyButtonText,
  onEmptyButtonClick
}) => {
  if (loading && tasks.length === 0) {
    return <SkeletonCard type="task" count={6} />;
  }

  if (tasks.length === 0) {
    return (
      <EmptyState
        title={emptyTitle || "You're all set!"}
        message={emptyMessage || 'Create your first task and start organizing your work.'}
        buttonText={emptyButtonText}
        onButtonClick={onEmptyButtonClick}
      />
    );
  }

  return (
    <div className="task-grid" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '1.5rem',
      width: '100%',
      marginTop: '1.5rem'
    }}>
      {tasks.map((task) => (
        <div key={task.id}>
          <TaskCard
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            disabled={disabled}
          />
        </div>
      ))}
    </div>
  );
};

export default TaskList;
