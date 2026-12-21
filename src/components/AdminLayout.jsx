import { useState } from 'react';
import { Menu, X, Moon, Sun, LogOut, Settings } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useAdminStore } from '../store/adminStore';
import AdminSidebar from './AdminSidebar';

export default function AdminLayout({ children }) {
  const { logout, user } = useAuthStore();
  const { sidebarOpen, toggleSidebar, adminDarkMode, toggleAdminDarkMode } = useAdminStore();

  return (
    <div className={`flex h-screen ${adminDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50'}`}>
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="flex flex-col flex-1">
        {/* Top Bar */}
        <div className={`flex items-center justify-between px-6 py-4 border-b ${
          adminDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
        }`}>
          {/* Left side - Menu toggle and title */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleSidebar}
              className={`p-2 rounded-lg ${
                adminDarkMode
                  ? 'hover:bg-gray-700'
                  : 'hover:bg-gray-100'
              }`}
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <h1 className="text-2xl font-bold text-primary-600">GroceryHub Admin</h1>
          </div>

          {/* Right side - Profile and settings */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleAdminDarkMode}
              className={`p-2 rounded-lg ${
                adminDarkMode
                  ? 'hover:bg-gray-700'
                  : 'hover:bg-gray-100'
              }`}
            >
              {adminDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <div className={`flex items-center space-x-3 px-4 py-2 rounded-lg ${
              adminDarkMode ? 'bg-gray-700' : 'bg-gray-100'
            }`}>
              <div className="text-right">
                <p className="text-sm font-medium">{user?.name}</p>
                <p className="text-xs text-gray-500">Admin</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold">
                {user?.name?.charAt(0) || 'A'}
              </div>
            </div>

            <button
              onClick={logout}
              className="p-2 rounded-lg hover:bg-red-100 text-red-600"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Page Content */}
        <div className={`flex-1 overflow-auto ${
          adminDarkMode ? 'bg-gray-900' : 'bg-gray-50'
        }`}>
          <div className="p-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
