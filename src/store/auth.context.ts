import { createContext } from 'react';
import type { User, AuthResponse } from '@/types/auth.types';

export interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  setAuth: (response: AuthResponse, remember: boolean) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
