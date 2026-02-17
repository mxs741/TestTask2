import { useState } from 'react';
import UserIcon from '@/assets/userIcon.svg?react';
import PassIcon from '@/assets/passIcon.svg?react';
import Icon from '@/assets/Icon.svg?react';
import {
  TextInput,
  PasswordInput,
  Checkbox,
  Button,
  Stack,
  Text,
  Anchor,
  Box,
  CloseButton,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useLogin } from '@/hooks/useLogin';

interface LoginFormValues {
  username: string;
  password: string;
  remember: boolean;
}

export function LoginForm() {
  const [remember, setRemember] = useState(false);

  const form = useForm<LoginFormValues>({
    initialValues: {
      username: '',
      password: '',
      remember: false,
    },
    validate: {
      username: (value) => (value.trim().length === 0 ? 'Введите логин' : null),
      password: (value) =>
        value.trim().length === 0 ? 'Введите пароль' : null,
    },
  });

  const { mutate: login, isPending } = useLogin({ remember });

  const handleSubmit = form.onSubmit((values) => {
    setRemember(values.remember);
    login({
      username: values.username,
      password: values.password,
    });
  });

  return (
    <Box component="form" onSubmit={handleSubmit} w={400}>
      <Stack gap="md">
        <Box ta="center" mb="xs">
          <Icon />
          <Text style={{ fontSize: '40px' }} fw={600}>
            Добро пожаловать!
          </Text>
          <Text size="sm" c="dimmed">
            Пожалуйста, авторизуйтесь
          </Text>
        </Box>

        <TextInput
          label="Логин"
          placeholder="Введите логин"
          leftSection={<UserIcon />}
          leftSectionWidth={42}
          radius={12}
          size="md"
          styles={{
            input: {
              paddingTop: '14px',
              paddingBottom: '14px',
            },
            label: {
              fontWeight: 400,
            },
          }}
          rightSection={
            form.values.username ? (
              <CloseButton
                size="sm"
                onClick={() => form.setFieldValue('username', '')}
              />
            ) : null
          }
          {...form.getInputProps('username')}
        />

        <PasswordInput
          label="Пароль"
          placeholder="Введите пароль"
          leftSection={<PassIcon />}
          leftSectionWidth={42}
          radius={12}
          size="md"
          styles={{
            input: {
              paddingTop: '14px',
              paddingBottom: '14px',
            },
            label: {
              fontWeight: 400,
            },
          }}
          {...form.getInputProps('password')}
        />

        <Checkbox
          label="Запомнить данные"
          c="dimmed"
          {...form.getInputProps('remember', { type: 'checkbox' })}
        />

        <Button
          type="submit"
          fullWidth
          p="16px"
          h="auto"
          radius={12}
          loading={isPending}
        >
          Войти
        </Button>

        <Text size="sm" ta="center" c="dimmed">
          или
        </Text>

        <Text size="sm" ta="center">
          Нет аккаунта?{' '}
          <Anchor component="span" fw={500}>
            Создать
          </Anchor>
        </Text>
      </Stack>
    </Box>
  );
}
