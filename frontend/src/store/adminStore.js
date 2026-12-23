import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAdminStore = create(
  persist(
    (set) => ({
      sidebarOpen: true,
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

      currentPage: 'dashboard',
      setCurrentPage: (page) => set({ currentPage: page }),

      adminDarkMode: false,
      toggleAdminDarkMode: () => set((state) => ({ adminDarkMode: !state.adminDarkMode })),
    }),
    {
      name: 'admin-store',
    }
  )
);
