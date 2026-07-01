import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import useDebounce from '../hooks/useDebounce';
import adminService from '../services/adminService';
import { formatDate } from '../utils/dateFormatter';

// Reusable Components
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import ConfirmModal from '../components/ui/ConfirmModal';
import Toast from '../components/common/Toast';
import EmptyState from '../components/ui/EmptyState';
import SkeletonCard from '../components/ui/SkeletonCard';
import AnimatedNumber from '../components/ui/AnimatedNumber';

const Admin = () => {
  const { user: currentUser } = useAuth();

  // User management states
  const [users, setUsers] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const pageSize = 5; // Clean console pagination size

  // Filter & Search states
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 400);

  // UI status states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [deletingUserId, setDeletingUserId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [toast, setToast] = useState(null);

  // Fetch users list
  const fetchUsers = useCallback(async (pageToFetch = currentPage) => {
    const params = {
      page: pageToFetch,
      size: pageSize,
      sort: 'createdAt,desc',
    };

    if (debouncedSearch.trim()) {
      params.search = debouncedSearch.trim();
    }

    const data = await adminService.getUsers(params);
    setUsers(data.content || []);
    setTotalUsers(data.totalElements || 0);
    setTotalPages(data.totalPages || 0);
  }, [debouncedSearch, currentPage]);

  // Synchronous loader callback
  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      await fetchUsers(currentPage);
    } catch (err) {
      console.error('Failed to query user accounts:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [fetchUsers, currentPage]);

  // Load user accounts on search/page transition
  useEffect(() => {
    loadUsers();
  }, [debouncedSearch, currentPage]);

  // Automatically reset to page 0 when search filter changes
  useEffect(() => {
    setCurrentPage(0);
  }, [debouncedSearch]);

  // User Deletion Mutation
  const handleDeleteUser = async () => {
    if (!confirmDeleteId) return;
    const idToDelete = confirmDeleteId;
    
    // Client-side block check safety validation
    if (idToDelete === currentUser?.id) {
      setToast({
        message: 'Cannot delete yourself.',
        type: 'error',
      });
      setConfirmDeleteId(null);
      return;
    }

    setDeletingUserId(idToDelete);
    setConfirmDeleteId(null);
    setToast(null);

    try {
      await adminService.deleteUser(idToDelete);
      setToast({
        message: 'User account deleted successfully!',
        type: 'success',
      });

      // Pagination boundary check: if last user on the current page gets deleted, go back
      if (users.length === 1 && currentPage > 0) {
        const prevPage = currentPage - 1;
        setCurrentPage(prevPage);
      } else {
        await loadUsers();
      }
    } catch (err) {
      // Catch and expose exact backend business exception error messages
      const backendMessage = err.response?.data?.message || 'Failed to delete user account.';
      setToast({
        message: backendMessage,
        type: 'error',
      });
    } finally {
      setDeletingUserId(null);
    }
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div style={{ width: '100%', maxWidth: 'var(--max-width-content)', margin: '0 auto', animation: 'fadeIn var(--transition-slow)' }}>
      {/* Toast notifications */}
      {toast && (
        <div className="toast-container">
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        </div>
      )}

      {/* Title console headers */}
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
            <h1 className="heading-xl" style={{ margin: 0, fontSize: '2.25rem' }}>Administration Panel</h1>
            <span className="badge" style={{ 
              borderColor: 'var(--color-warning)', 
              color: 'var(--color-warning)',
              background: 'rgba(245, 158, 11, 0.15)',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              fontSize: '0.75rem'
            }}>
              Admin Console
            </span>
          </div>
          <p className="text-lead" style={{ fontSize: '0.95rem', color: 'var(--text-muted)', margin: '0.25rem 0 0 0' }}>
            Manage registered accounts, inspect metadata, and moderate system access.
          </p>
        </div>
      </div>

      {/* User Statistics Count */}
      <div className="stats-container" style={{ marginBottom: '2rem' }}>
        <div className="stat-card" style={{ borderLeft: '3px solid var(--color-warning)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="stat-label">Total Registered Users</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-warning)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <span className="stat-value" style={{ color: 'var(--color-warning)' }}>
            {loading && users.length === 0 ? '...' : <AnimatedNumber value={totalUsers} />}
          </span>
        </div>
      </div>

      {/* Search and Refresh panel */}
      <div className="glass-card" style={{ 
        maxWidth: 'none', 
        padding: '1.5rem', 
        marginBottom: '2rem', 
        display: 'flex', 
        gap: '1rem', 
        alignItems: 'center', 
        flexWrap: 'wrap', 
        textAlign: 'left' 
      }}>
        <SearchBar 
          value={searchTerm} 
          onChange={setSearchTerm} 
          loading={searchTerm !== debouncedSearch} 
        />
        <button
          type="button"
          onClick={loadUsers}
          disabled={loading || !!deletingUserId}
          className="btn btn-secondary flex-center"
          style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', gap: '0.5rem' }}
          aria-label="Refresh user accounts list"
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
            className={loading ? 'spinner' : ''}
          >
            <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
          </svg>
          <span>Refresh</span>
        </button>
      </div>

      {/* Main Administrative Listing Section */}
      {loading && users.length === 0 ? (
        <SkeletonCard type="users" count={pageSize} />
      ) : error ? (
        <EmptyState
          title="Failed to Load Users"
          message="We encountered a network error trying to query the administrative users registry. Try checking your backend connection."
          buttonText="Retry"
          onButtonClick={loadUsers}
        />
      ) : users.length === 0 ? (
        <EmptyState
          title="No Users Registered"
          message={searchTerm ? "Try searching for another user credential." : "There are no users registered in the system."}
          buttonText={searchTerm ? "Clear Search" : undefined}
          onButtonClick={searchTerm ? () => setSearchTerm('') : undefined}
        />
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="desktop-view">
            <table className="user-table">
              <thead>
                <tr>
                  <th style={{ width: '60px' }}>Avatar</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Created Date</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>
                      <div className="avatar" style={{ width: '32px', height: '32px', fontSize: '0.8rem' }} aria-hidden="true">
                        {getInitials(u.name)}
                      </div>
                    </td>
                    <td style={{ fontWeight: '500', color: 'var(--text-primary)' }}>{u.name}</td>
                    <td>{u.email}</td>
                    <td>
                      <span className="badge" style={{
                        fontSize: '0.7rem',
                        padding: '0.15rem 0.5rem',
                        background: u.role === 'ADMIN' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(99, 102, 241, 0.15)',
                        color: u.role === 'ADMIN' ? 'var(--color-danger-light)' : 'var(--color-primary)',
                        border: u.role === 'ADMIN' ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid rgba(99, 102, 241, 0.3)'
                      }}>
                        {u.role}
                      </span>
                    </td>
                    <td>{formatDate(u.createdAt)}</td>
                    <td style={{ textAlign: 'right' }}>
                      <button
                        className="btn flex-center"
                        style={{
                          padding: '0.4rem 0.8rem',
                          fontSize: '0.8rem',
                          backgroundColor: 'rgba(239, 68, 68, 0.1)',
                          color: 'var(--color-danger)',
                          border: '1px solid rgba(239, 68, 68, 0.2)',
                          gap: '0.35rem',
                          marginLeft: 'auto'
                        }}
                        onClick={() => setConfirmDeleteId(u.id)}
                        disabled={loading || !!deletingUserId}
                        aria-label={`Delete user ${u.name}`}
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                        <span>Delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Profile Card View */}
          <div className="mobile-view" style={{ flexDirection: 'column', gap: '1rem' }}>
            {users.map((u) => (
              <div 
                key={u.id} 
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
                  <div className="avatar" style={{ width: '40px', height: '40px', fontSize: '1rem', flexShrink: 0 }} aria-hidden="true">
                    {getInitials(u.name)}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: '600', color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {u.name}
                    </h4>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block', whiteSpace: 'nowrap' }}>
                      {u.email}
                    </span>
                  </div>
                </div>
                <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '0.5rem 0', opacity: 0.5 }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge" style={{
                    fontSize: '0.7rem',
                    padding: '0.15rem 0.5rem',
                    background: u.role === 'ADMIN' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(99, 102, 241, 0.15)',
                    color: u.role === 'ADMIN' ? 'var(--color-danger-light)' : 'var(--color-primary)',
                    border: u.role === 'ADMIN' ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid rgba(99, 102, 241, 0.3)'
                  }}>
                    {u.role}
                  </span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{formatDate(u.createdAt)}</span>
                </div>
                <button
                  className="btn flex-center"
                  style={{
                    padding: '0.5rem',
                    fontSize: '0.85rem',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    color: 'var(--color-danger)',
                    border: '1px solid rgba(239, 68, 68, 0.2)',
                    gap: '0.35rem',
                    marginTop: '0.5rem',
                    width: '100%'
                  }}
                  onClick={() => setConfirmDeleteId(u.id)}
                  disabled={loading || !!deletingUserId}
                  aria-label={`Delete user ${u.name}`}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                  <span>Delete User</span>
                </button>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              disabled={loading || !!deletingUserId}
            />
          )}
        </>
      )}

      {/* Delete User Confirm Modal Dialog */}
      <ConfirmModal
        isOpen={!!confirmDeleteId}
        title="Delete User Account"
        message="Are you sure you want to delete this user? All associated task workflows and resources will be permanently removed. This action is irreversible."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDeleteUser}
        onCancel={() => setConfirmDeleteId(null)}
        loading={!!deletingUserId}
      />
    </div>
  );
};

export default Admin;
