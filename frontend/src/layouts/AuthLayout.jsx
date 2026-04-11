import React from 'react';
import { Outlet } from 'react-router-dom';

function AuthLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-[#1A1D23] transition-colors duration-300">
      <Outlet />
    </div>
  );
}

export default AuthLayout;
