import React, { useState } from 'react';
import './index.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminDashboard from './AdminDashboard';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeaders';

const App = () => {
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const toggleSidebar = () => {
    setSidebarVisible((prevVisible) => !prevVisible);
  };

  return (
    <div className="relative min-h-screen bg-gray-100">
      <AdminSidebar
        sidebarVisible={sidebarVisible}
        toggleSidebar={toggleSidebar}
      />

      {sidebarVisible && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      <div className="md:ml-[256px]">
        <AdminHeader toggleSidebar={toggleSidebar} />
        <main className="p-4 mt-[56px]">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<AdminDashboard />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;
