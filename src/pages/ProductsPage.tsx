import { useState } from 'react';
import PlusIcon from '@/assets/plus.svg?react';
import SearchIcon from '@/assets/search.svg?react';
import {
  Container,
  Title,
  Group,
  Button,
  ActionIcon,
  Paper,
  Text,
  TextInput,
} from '@mantine/core';
import { useQueryClient } from '@tanstack/react-query';
import { ProductsTable } from '@/components/products/ProductsTable';
import { AddProductModal } from '@/components/products/AddProductModal';

export function ProductsPage() {
  const [addModalOpened, setAddModalOpened] = useState(false);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ['products'] });
  };

  return (
    <Container size="100%" py="xl">
      <Group justify="center" align="center" mb="lg">
        <Title order={2}>Товары</Title>
        <TextInput
          placeholder="Найти"
          leftSection={<SearchIcon />}
          value={search}
          onChange={(e) => handleSearch(e.currentTarget.value)}
          leftSectionWidth={42}
          style={{
            flex: 1,
            maxWidth: 1023,
            margin: '0 auto',
          }}
          styles={{
            input: {
              padding: '12px 20px 12px 42px',
              height: 'auto',
              backgroundColor: '#F3F3F3',
            },
          }}
        />
        <div style={{ width: '100px' }} />
      </Group>

      <Paper shadow="xs" radius="md" p="lg" withBorder>
        <Group justify="space-between" mb="md">
          <Text fw={600}>Все позиции</Text>
          <Group gap="sm">
            <ActionIcon variant="subtle" color="gray" onClick={handleRefresh}>
              <Text size="xs">⟳</Text>
            </ActionIcon>
            <Button
              leftSection={<PlusIcon />}
              onClick={() => setAddModalOpened(true)}
            >
              Добавить
            </Button>
          </Group>
        </Group>

        <ProductsTable search={search} page={page} onPageChange={setPage} />
      </Paper>

      <AddProductModal
        opened={addModalOpened}
        onClose={() => setAddModalOpened(false)}
      />
    </Container>
  );
}
