import { Navigate, Outlet } from 'react-router-dom';
import { Center, Loader } from '@mantine/core';
import { useAuth } from '@/store/useAuth';

import type { ReactNode } from 'react';

export function PublicRoute(): ReactNode {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <Center h="100vh">
        <Loader size="lg" />
      </Center>
    );
  }

  return isAuthenticated ? <Navigate to="/products" replace /> : <Outlet />;
}
