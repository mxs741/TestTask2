import { Center, Paper } from '@mantine/core';
import { LoginForm } from '@/components/auth/LoginForm';

export function LoginPage() {
  return (
    <Center h="100vh" bg="#F9F9F9">
      <Paper
        style={{ outline: '1px solid #C9C9C9', outlineOffset: '-6px' }}
        bd="6px solid #fff"
        bg="#F9F9F9"
        radius="34px"
        p="48px"
        withBorder
      >
        <LoginForm />
      </Paper>
    </Center>
  );
}
