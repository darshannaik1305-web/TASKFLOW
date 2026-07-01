import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import useDebounce from '../hooks/useDebounce';
import taskService from '../services/taskService';

// Subcomponents
import DashboardStats from '../components/DashboardStats';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import TaskList from '../components/TaskList';
import Pagination from '../components/Pagination';
import TaskForm from '../components/TaskForm';
import ConfirmModal from '../components/ui/ConfirmModal';
import Toast from '../components/common/Toast';
import EmptyState from '../components/ui/EmptyState';

const Dashboard = () => {
  const { user } = useAuth();

  // Task lists and page state
  const [tasks, setTasks] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const pageSize = 6; // Compact grid layout size

  // Statistics state
  const [stats, setStats] = useState({
    total: 0,
    todo: 0,
    inProgress: 0,
    completed: 0,
  });

  // Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 400);
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');

  // UI state
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [mutationLoading, setMutationLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTaskId, setDeletingTaskId] = useState(null);
  const [toast, setToast] = useState(null);

  // Fetch only statistics (Total, Todo, InProgress, Completed)
  const fetchStats = async () => {
    try {
      const data = await taskService.getTasks({ page: 0, size: 10000 });
      const allTasks = data.content || [];
      const todo = allTasks.filter((t) => t.status === 'TODO').length;
      const inProgress = allTasks.filter((t) => t.status === 'IN_PROGRESS').length;
      const completed = allTasks.filter((t) => t.status === 'COMPLETED').length;

      setStats({
        total: allTasks.length,
        todo,
        inProgress,
        completed,
      });
    } catch (err) {
      console.error('Failed to fetch statistics:', err);
    }
  };

  // Fetch paginated task list according to active page, search query, and filters
  const fetchTasks = useCallback(async (pageToFetch = currentPage) => {
    const params = {
      page: pageToFetch,
      size: pageSize,
      sort: 'createdAt,desc',
    };

    if (debouncedSearch.trim()) {
      params.search = debouncedSearch.trim();
    }
    if (statusFilter) {
      params.status = statusFilter;
    }
    if (priorityFilter) {
      params.priority = priorityFilter;
    }

    const data = await taskService.getTasks(params);
    setTasks(data.content || []);
    setTotalPages(data.totalPages || 0);
    
    // Safety check: if current page is out of bounds due to deletions, bounce back
    if (data.totalPages > 0 && pageToFetch >= data.totalPages) {
      const correctPage = data.totalPages - 1;
      setCurrentPage(correctPage);
      fetchTasks(correctPage);
    }
  }, [debouncedSearch, statusFilter, priorityFilter, currentPage]);

  // Synchronous composite data loader
  const loadDashboardData = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      await Promise.all([fetchTasks(currentPage), fetchStats()]);
    } catch (err) {
      console.error('Error loading dashboard data:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [fetchTasks, currentPage]);

  // Trigger loading on initial mount
  useEffect(() => {
    loadDashboardData();
  }, [debouncedSearch, statusFilter, priorityFilter, currentPage]);

  // Reset pagination to page 0 whenever filter conditions or searches change
  useEffect(() => {
    setCurrentPage(0);
  }, [debouncedSearch, statusFilter, priorityFilter]);

  // Mutation: Create or Update Task
  const handleCreateOrUpdate = async (taskData) => {
    setMutationLoading(true);
    setToast(null);
    try {
      if (editingTask) {
        await taskService.updateTask(editingTask.id, taskData);
        setToast({
          message: 'Task updated successfully!',
          type: 'success',
        });
      } else {
        await taskService.createTask(taskData);
        setToast({
          message: 'Task created successfully!',
          type: 'success',
        });
      }
      
      setIsFormOpen(false);
      setEditingTask(null);
      await loadDashboardData();
    } catch (err) {
      const backendMessage = err.response?.data?.message || 'Failed to save task details. Please try again.';
      setToast({
        message: backendMessage,
        type: 'error',
      });
    } finally {
      setMutationLoading(false);
    }
  };

  // Mutation: Delete Task
  const handleDelete = async () => {
    if (!deletingTaskId) return;
    setMutationLoading(true);
    setToast(null);
    try {
      await taskService.deleteTask(deletingTaskId);
      setToast({
        message: 'Task deleted successfully!',
        type: 'success',
      });
      setDeletingTaskId(null);
      await loadDashboardData();
    } catch (err) {
      const backendMessage = err.response?.data?.message || 'Failed to delete task. Please try again.';
      setToast({
        message: backendMessage,
        type: 'error',
      });
    } finally {
      setMutationLoading(false);
    }
  };

  // Clear filters handler
  const handleClearFilters = () => {
    setSearchTerm('');
    setStatusFilter('');
    setPriorityFilter('');
    setCurrentPage(0);
  };

  return (
    <div style={{ width: '100%', maxWidth: 'var(--max-width-content)', margin: '0 auto', animation: 'fadeIn var(--transition-slow)' }}>
      {/* Toast Alerts */}
      {toast && (
        <div className="toast-container">
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        </div>
      )}

      {/* Header section with icons and subtitle */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '2rem', 
        flexWrap: 'wrap', 
        gap: '1rem',
        textAlign: 'left'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <h1 className="heading-xl" style={{ margin: 0, fontSize: '2.25rem' }}>Dashboard</h1>
            <span style={{ fontSize: '1.8rem', animation: 'pulsate 2s infinite' }} aria-hidden="true">👋</span>
          </div>
          <p className="text-lead" style={{ fontSize: '0.95rem', color: 'var(--text-muted)', margin: '0.25rem 0 0 0' }}>
            Manage your tasks efficiently and stay productive. Welcome, <strong>{user?.name || 'User'}</strong>!
          </p>
        </div>
        <button 
          className="btn btn-primary" 
          onClick={() => { setEditingTask(null); setIsFormOpen(true); }}
          disabled={loading || mutationLoading}
        >
          + New Task
        </button>
      </div>

      {/* Statistics display with skeleton support */}
      <DashboardStats stats={stats} loading={loading && tasks.length === 0} />

      {/* Search and Filters panel */}
      <div className="glass-card" style={{ 
        maxWidth: 'none', 
        padding: '1.5rem', 
        marginBottom: '2rem', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '1rem',
        textAlign: 'left'
      }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <SearchBar 
            value={searchTerm} 
            onChange={setSearchTerm} 
            loading={searchTerm !== debouncedSearch} 
          />
        </div>
        <FilterBar
          status={statusFilter}
          onStatusChange={setStatusFilter}
          priority={priorityFilter}
          onPriorityChange={setPriorityFilter}
          onRefresh={loadDashboardData}
          onClearFilters={handleClearFilters}
          hasActiveFilters={!!(searchTerm.trim() || statusFilter || priorityFilter)}
          disabled={loading || mutationLoading}
        />
      </div>

      {/* Main Content Area */}
      {error ? (
        <EmptyState
          title="Failed to Load Tasks"
          message="We encountered an error connecting to the task service. Please verify your connection or try again."
          buttonText="Retry"
          onButtonClick={loadDashboardData}
        />
      ) : (
        <>
          <TaskList
            tasks={tasks}
            loading={loading}
            onEdit={(task) => { setEditingTask(task); setIsFormOpen(true); }}
            onDelete={(id) => setDeletingTaskId(id)}
            disabled={loading || mutationLoading}
            emptyTitle={searchTerm || statusFilter || priorityFilter ? "No Matching Tasks" : "You're all set!"}
            emptyMessage={searchTerm || statusFilter || priorityFilter ? "Try adjusting your search query or filters to find what you need." : "Create your first task and start organizing your work."}
            emptyButtonText={searchTerm || statusFilter || priorityFilter ? "Clear Filters" : "Create Task"}
            onEmptyButtonClick={searchTerm || statusFilter || priorityFilter ? handleClearFilters : () => { setEditingTask(null); setIsFormOpen(true); }}
          />

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              disabled={loading || mutationLoading}
            />
          )}
        </>
      )}

      {/* Form Dialog Modal */}
      <TaskForm
        isOpen={isFormOpen}
        task={editingTask}
        onSubmit={handleCreateOrUpdate}
        onClose={() => { setIsFormOpen(false); setEditingTask(null); }}
        loading={mutationLoading}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!deletingTaskId}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action is permanent and cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDelete}
        onCancel={() => setDeletingTaskId(null)}
        loading={mutationLoading}
      />
    </div>
  );
};

export default Dashboard;
