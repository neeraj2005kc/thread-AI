import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, CartItem, Product } from '@/types';
import API from '@/lib/api';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  googleLogin: (googleId: string, name: string, email: string, avatar?: string) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<User>) => Promise<void>;
  checkAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email, password) => {
        set({ isLoading: true });
        try {
          const res = await API.post('/auth/login', { email, password });
          const { token, user } = res.data;
          localStorage.setItem('threadverse_token', token);
          set({ user, token, isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      register: async (name, email, password) => {
        set({ isLoading: true });
        try {
          const res = await API.post('/auth/register', { name, email, password });
          const { token, user } = res.data;
          localStorage.setItem('threadverse_token', token);
          set({ user, token, isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      googleLogin: async (googleId, name, email, avatar) => {
        set({ isLoading: true });
        try {
          const res = await API.post('/auth/google', { googleId, name, email, avatar });
          const { token, user } = res.data;
          localStorage.setItem('threadverse_token', token);
          set({ user, token, isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      logout: () => {
        localStorage.removeItem('threadverse_token');
        localStorage.removeItem('threadverse_user');
        set({ user: null, token: null, isAuthenticated: false });
      },

      updateUser: async (data) => {
        try {
          const res = await API.put('/auth/profile', data);
          set({ user: res.data });
        } catch (error) {
          throw error;
        }
      },

      checkAuth: () => {
        const token = localStorage.getItem('threadverse_token');
        const userStr = localStorage.getItem('threadverse_user');
        if (token && userStr) {
          try {
            const user = JSON.parse(userStr);
            set({ user, token, isAuthenticated: true });
          } catch {
            set({ user: null, token: null, isAuthenticated: false });
          }
        }
      },
    }),
    {
      name: 'threadverse-auth',
      partialize: (state) => ({ user: state.user, token: state.token, isAuthenticated: state.isAuthenticated }),
    }
  )
);
