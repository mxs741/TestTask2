import { useState, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { AuthResponse, User } from '@/types/auth.types';
import { tokenStorage } from '@/lib/token';
import { authApi } from '@/api/auth.api';
import { AuthContext } from './auth.context';

function toUser(data: AuthResponse): User {
  return {
    id: data.id,
    username: data.username,
    email: data.email,
    firstName: data.firstName,
    lastName: data.lastName,
    image: data.image,
  };
}

export function AuthProvider({ children }: { children: ReactNode }): ReactNode {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      if (!tokenStorage.isAuthenticated()) {
        setIsLoading(false);
        return;
      }
      try {
        const { data } = await authApi.getMe();
        setUser(data);
      } catch {
        tokenStorage.clear();
      } finally {
        setIsLoading(false);
      }
    };
    init();
  }, []);

  const setAuth = useCallback((response: AuthResponse, remember: boolean) => {
    tokenStorage.setTokens(
      response.accessToken,
      response.refreshToken,
      remember,
    );
    setUser(toUser(response));
  }, []);

  const logout = useCallback(() => {
    tokenStorage.clear();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isLoading, isAuthenticated: !!user, setAuth, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
