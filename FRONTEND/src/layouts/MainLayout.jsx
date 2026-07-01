import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

const MainLayout = () => {
  return (
    <div className="app-container">
      <Navbar />
      <main className="page-container">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
