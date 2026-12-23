import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useThemeStore = create(
  persist(
    (set, get) => ({
      isDark: false,
      toggleTheme: () => {
        set((state) => {
          const newIsDark = !state.isDark;
          console.log('Setting dark mode to:', newIsDark);
          
          // Update DOM immediately
          const html = document.documentElement;
          if (newIsDark) {
            html.classList.add('dark');
            html.style.colorScheme = 'dark';
          } else {
            html.classList.remove('dark');
            html.style.colorScheme = 'light';
          }
          
          console.log('HTML classes:', html.className);
          console.log('Has dark class:', html.classList.contains('dark'));
          
          return { isDark: newIsDark };
        });
      },
      setTheme: (isDark) => {
        const html = document.documentElement;
        if (isDark) {
          html.classList.add('dark');
          html.style.colorScheme = 'dark';
        } else {
          html.classList.remove('dark');
          html.style.colorScheme = 'light';
        }
        set({ isDark });
      },
      initTheme: () => {
        const { isDark } = get();
        console.log('Init theme - isDark:', isDark);
        const html = document.documentElement;
        if (isDark) {
          html.classList.add('dark');
          html.style.colorScheme = 'dark';
        } else {
          html.classList.remove('dark');
          html.style.colorScheme = 'light';
        }
      },
    }),
    {
      name: 'theme-storage',
    }
  )
);
