import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../utils/routes';

const NotFound = () => {
  return (
    <div className="glass-card">
      <h1 className="heading-xl" style={{ fontSize: '4rem', color: 'var(--color-danger)' }}>404</h1>
      <h2 className="heading-lg" style={{ marginBottom: '1rem' }}>Page Not Found</h2>
      <p className="text-lead" style={{ marginBottom: '2.5rem' }}>
        Oops! The page you are looking for does not exist or has been moved.
      </p>
      
      <Link to={ROUTES.LOGIN} className="btn btn-primary">
        Go Back to Login
      </Link>
    </div>
  );
};

export default NotFound;
