import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      savedAddresses: [],

      login: (email, password) => {
        // Mock authentication
        set({
          user: {
            id: Math.random().toString(36).substr(2, 9),
            email,
            name: email.split('@')[0],
            createdAt: new Date().toISOString(),
          },
          isAuthenticated: true,
        });
      },

      register: (email, name, password) => {
        set({
          user: {
            id: Math.random().toString(36).substr(2, 9),
            email,
            name,
            createdAt: new Date().toISOString(),
          },
          isAuthenticated: true,
          savedAddresses: [
            {
              id: '1',
              label: 'Home',
              address: '',
              city: '',
              state: '',
              pincode: '',
              isDefault: true,
            },
          ],
        });
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
        });
      },

      updateProfile: (data) => {
        const user = get().user;
        if (user) {
          set({
            user: {
              ...user,
              ...data,
            },
          });
        }
      },

      addAddress: (address) => {
        const newAddress = {
          id: Math.random().toString(36).substr(2, 9),
          ...address,
          isDefault: get().savedAddresses.length === 0,
        };
        set({
          savedAddresses: [...get().savedAddresses, newAddress],
        });
        return newAddress;
      },

      updateAddress: (id, address) => {
        set({
          savedAddresses: get().savedAddresses.map((addr) =>
            addr.id === id ? { ...addr, ...address } : addr
          ),
        });
      },

      deleteAddress: (id) => {
        set({
          savedAddresses: get().savedAddresses.filter((addr) => addr.id !== id),
        });
      },

      setDefaultAddress: (id) => {
        set({
          savedAddresses: get().savedAddresses.map((addr) => ({
            ...addr,
            isDefault: addr.id === id,
          })),
        });
      },
    }),
    { name: 'auth-store' }
  )
);
