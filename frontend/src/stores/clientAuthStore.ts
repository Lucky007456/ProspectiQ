import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ClientUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  membershipTier?: string;
  totalPoints?: number;
  customerId: string;
  createdAt?: string;
  totalOrders?: number;
  totalSpent?: number;
}

interface ClientAuthState {
  clientUser: ClientUser | null;
  isClientAuthenticated: boolean;
  clientLogin: (user: ClientUser) => void;
  clientLogout: () => void;
}

export const useClientAuthStore = create<ClientAuthState>()(
  persist(
    (set) => ({
      clientUser: null,
      isClientAuthenticated: false,
      clientLogin: (user: ClientUser) => set({ clientUser: user, isClientAuthenticated: true }),
      clientLogout: () => set({ clientUser: null, isClientAuthenticated: false }),
    }),
    {
      name: 'client-auth-storage',
    }
  )
);
