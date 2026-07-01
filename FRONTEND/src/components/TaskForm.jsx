import React, { useState, useEffect, useRef } from 'react';
import FormInput from './ui/FormInput';
import Button from './ui/Button';

const TaskForm = ({ isOpen, task = null, onSubmit, onClose, loading = false }) => {
  const modalRef = useRef(null);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'TODO',
    priority: 'MEDIUM',
    dueDate: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'TODO',
        priority: task.priority || 'MEDIUM',
        dueDate: task.dueDate || '',
      });
    } else {
      setFormData({
        title: '',
        description: '',
        status: 'TODO',
        priority: 'MEDIUM',
        dueDate: '',
      });
    }
    setErrors({});
  }, [task, isOpen]);

  // Accessibility effects: Focus Trap, Auto-focus, Escape closing
  useEffect(() => {
    if (!isOpen) return;

    // Focus the title input automatically
    const titleInput = modalRef.current?.querySelector('input[name="title"]');
    if (titleInput) {
      const timer = setTimeout(() => {
        titleInput.focus();
      }, 50);
      return () => clearTimeout(timer);
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        // Filter out disabled/hidden elements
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    // Title validation
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    } else if (formData.title.length > 255) {
      newErrors.title = 'Title must not exceed 255 characters';
    }

    // Description validation
    if (formData.description && formData.description.length > 2000) {
      newErrors.description = 'Description must not exceed 2000 characters';
    }

    // Due Date validation (Future or Present)
    if (formData.dueDate) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const parts = formData.dueDate.split('-');
      if (parts.length === 3) {
        const inputDate = new Date(
          parseInt(parts[0], 10),
          parseInt(parts[1], 10) - 1,
          parseInt(parts[2], 10)
        );
        if (inputDate < today) {
          newErrors.dueDate = 'Due date must be in the present or future';
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return; // Prevent duplicate submissions
    if (!validate()) return;
    onSubmit(formData);
  };

  return (
    <div className="modal-overlay flex-center" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div 
        className="modal-container" 
        style={{ maxWidth: '500px', width: '90%', outline: 'none' }}
        ref={modalRef}
        tabIndex="-1"
      >
        <h3 id="modal-title" className="heading-lg" style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
          {task ? 'Edit Task' : 'Create Task'}
        </h3>
        
        <form onSubmit={handleSubmit} noValidate>
          <FormInput
            label="Task Title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter task title"
            error={errors.title}
            required={true}
          />

          <div className="form-group" style={{ marginBottom: '1.25rem', textAlign: 'left' }}>
            <label className="form-label" htmlFor="description">Description</label>
            <textarea
              name="description"
              id="description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter task description (optional)"
              className={`form-input ${errors.description ? 'form-input-error' : ''}`}
              style={{ resize: 'vertical', minHeight: '80px' }}
            />
            {errors.description && (
              <span className="form-error-msg">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{errors.description}</span>
              </span>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
            <div className="form-group" style={{ textAlign: 'left' }}>
              <label className="form-label" htmlFor="status">Status</label>
              <select
                name="status"
                id="status"
                value={formData.status}
                onChange={handleChange}
                className="form-input"
                style={{ backgroundColor: 'var(--bg-primary)' }}
              >
                <option value="TODO">To Do</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>

            <div className="form-group" style={{ textAlign: 'left' }}>
              <label className="form-label" htmlFor="priority">Priority</label>
              <select
                name="priority"
                id="priority"
                value={formData.priority}
                onChange={handleChange}
                className="form-input"
                style={{ backgroundColor: 'var(--bg-primary)' }}
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>
          </div>

          <FormInput
            label="Due Date"
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            placeholder="Select due date"
            error={errors.dueDate}
          />

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2rem' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <div style={{ minWidth: '120px' }}>
              <Button type="submit" loading={loading} disabled={loading}>
                {task ? 'Update' : 'Create'}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
