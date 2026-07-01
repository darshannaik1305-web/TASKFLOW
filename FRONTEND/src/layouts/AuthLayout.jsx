import React from 'react';
import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="flex-center" style={{ minHeight: '100vh', width: '100vw', padding: '1rem' }}>
      <Outlet />
    </div>
  );
};

export default AuthLayout;
