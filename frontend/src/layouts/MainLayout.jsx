import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import Navbar from "../Components/Navbar";
import DecisionPanel from "../Components/DecisionPanel";
import EventsModal from "../Components/EventsModal";

function MainLayout() {
  const [user, setUser] = useState(null);
  const [isEventsModalOpen, setIsEventsModalOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved === null ? false : JSON.parse(saved);
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('user') || sessionStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-[#1A1D23] transition-colors duration-300">
      {/* Sidebar */}
      <Sidebar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />

      {/* Main area */}
      <div className="flex flex-1 flex-col overflow-hidden relative">
        {/* Navbar */}
        <Navbar 
          isDarkMode={isDarkMode}
          onToggleDarkMode={toggleDarkMode}
          onEventsClick={() => setIsEventsModalOpen(true)} 
          onMenuClick={() => setIsMobileOpen(!isMobileOpen)}
        />

        {/* Fixed page content */}
        <div className="flex-1 overflow-y-auto w-full">
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <Outlet />
          </div>
        </div>

        {/* Global Modals */}
        <EventsModal 
          isOpen={isEventsModalOpen} 
          onClose={() => setIsEventsModalOpen(false)} 
        />

        {/* Decision Panel (Only for players) */}
        {user?.role === 'joueur' && <DecisionPanel />}
      </div>
    </div>
  );
}

export default MainLayout;
