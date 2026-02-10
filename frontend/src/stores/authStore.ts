import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: localStorage.getItem('accessToken'),
  isAuthenticated: !!localStorage.getItem('accessToken'),
  login: (token: string, user: User) => {
    localStorage.setItem('accessToken', token);
    set({ token, user, isAuthenticated: true });
  },
  logout:() => {
    localStorage.removeItem('accessToken');
    set({ token: null, user: null, isAuthenticated: false });
  },
}));
