import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { notifications } from '@mantine/notifications';
import { authApi } from '@/api/auth.api';
import { useAuth } from '@/store/useAuth';
import type { LoginRequest } from '@/types/auth.types';
import type { ApiErrorResponse } from '@/types/api.types';

interface UseLoginOptions {
  remember: boolean;
}

export function useLogin({ remember }: UseLoginOptions) {
  const { setAuth } = useAuth();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (credentials: LoginRequest) =>
      authApi.login(credentials).then((res) => res.data),

    onSuccess: (data) => {
      setAuth(data, remember);
      navigate('/products', { replace: true });
    },

    onError: (error: ApiErrorResponse) => {
      const message =
        error.response?.data?.message ||
        'Не удалось войти. Проверьте логин и пароль.';

      notifications.show({
        title: 'Ошибка авторизации',
        message,
        color: 'red',
        autoClose: 5000,
      });
    },
  });
}
