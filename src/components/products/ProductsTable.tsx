import { useMemo } from 'react';
import PlusIcon from '@/assets/plus-action.svg?react';
import MoreIcon from '@/assets/more.svg?react';
import {
  Table,
  Group,
  Text,
  Pagination,
  ActionIcon,
  Checkbox,
  Image,
  Box,
  Skeleton,
  UnstyledButton,
  Center,
  Progress,
} from '@mantine/core';
import { useDebouncedValue } from '@mantine/hooks';
import { useProducts } from '@/hooks/useProducts';
import { useLocalProducts } from '@/store/localProducts.store';
import type { SortField, SortState } from '@/store/localProducts.store';
import type { Product } from '@/types/products.types';
import { useState } from 'react';

const PAGE_SIZE = 20;

interface ProductsTableProps {
  search: string;
  page: number;
  onPageChange: (page: number) => void;
}

function SortableHeader({
  label,
  field,
  sort,
  onSort,
}: {
  label: string;
  field: SortField;
  sort: SortState;
  onSort: (field: SortField) => void;
}) {
  const isActive = sort.field === field;

  return (
    <UnstyledButton onClick={() => onSort(field)}>
      <Group gap={4} wrap="nowrap">
        <Text fw={500} size="sm">
          {label}
        </Text>
        <Center w={16}>
          <Text size="xs" c={isActive ? 'blue' : 'dimmed'}>
            {isActive ? (sort.order === 'asc' ? '↑' : '↓') : '↕'}
          </Text>
        </Center>
      </Group>
    </UnstyledButton>
  );
}

function formatPrice(value: number): string {
  return value.toLocaleString('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function ProductsTable({
  search,
  page,
  onPageChange,
}: ProductsTableProps) {
  const [debouncedSearch] = useDebouncedValue(search, 400);
  const [selected, setSelected] = useState<Set<number>>(new Set());

  const { localProducts, sort, setSort } = useLocalProducts();

  const { data, isLoading, isFetching } = useProducts({
    limit: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
    ...(sort.field && { sortBy: sort.field, order: sort.order }),
    ...(debouncedSearch && { search: debouncedSearch }),
  });

  const handleSort = (field: SortField) => {
    setSort(field);
    onPageChange(1);
  };

  const toggleSelect = (id: number) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const products = useMemo(() => {
    const apiProducts = data?.products ?? [];
    if (page === 1 && !debouncedSearch) {
      return [...localProducts, ...apiProducts];
    }
    return apiProducts;
  }, [data?.products, localProducts, page, debouncedSearch]);

  const totalPages = Math.ceil((data?.total ?? 0) / PAGE_SIZE);

  const rows = products.map((product: Product) => (
    <Table.Tr
      key={product.id}
      bg={
        selected.has(product.id) ? 'var(--mantine-color-blue-light)' : undefined
      }
    >
      <Table.Td w={40}>
        <Checkbox
          checked={selected.has(product.id)}
          onChange={() => toggleSelect(product.id)}
        />
      </Table.Td>
      <Table.Td>
        <Group gap="sm" wrap="nowrap">
          <Image
            src={product.thumbnail || undefined}
            w={40}
            h={40}
            radius="sm"
            fallbackSrc="https://placehold.co/40x40?text=—"
          />
          <Box>
            <Text size="sm" fw={500} lineClamp={1}>
              {product.title}
            </Text>
            <Text size="xs" c="dimmed" lineClamp={1}>
              {product.category || '—'}
            </Text>
          </Box>
        </Group>
      </Table.Td>
      <Table.Td>
        <Text size="sm">{product.brand || '—'}</Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm" c="dimmed">
          {product.sku || '—'}
        </Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm" c={product.rating < 3 ? 'red' : undefined}>
          {product.rating}/5
        </Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm" fw={500}>
          {formatPrice(product.price)}
        </Text>
      </Table.Td>
      <Table.Td w={80}>
        <Group gap={4}>
          <ActionIcon variant="filled" color="blue" size="sm" radius="xl">
            {/* ICON: plus */}
            <PlusIcon />
            <Text size="xs">+</Text>
          </ActionIcon>
          <ActionIcon variant="subtle" color="gray" size="sm" radius="xl">
            {/* ICON: dots (more actions) */}
            <MoreIcon />
            <Text size="xs">⋯</Text>
          </ActionIcon>
        </Group>
      </Table.Td>
    </Table.Tr>
  ));

  const skeletonRows = Array.from({ length: 5 }).map((_, i) => (
    <Table.Tr key={`skeleton-${i}`}>
      {Array.from({ length: 7 }).map((_, j) => (
        <Table.Td key={j}>
          <Skeleton height={20} />
        </Table.Td>
      ))}
    </Table.Tr>
  ));

  return (
    <Box>
      {isFetching && !isLoading && (
        <Progress value={100} animated size="xs" mb="xs" />
      )}

      {/* Таблица */}
      <Box pos="relative">
        <Table striped={false} highlightOnHover verticalSpacing="sm">
          <Table.Thead>
            <Table.Tr>
              <Table.Th w={40} />
              <Table.Th>
                <SortableHeader
                  label="Наименование"
                  field="title"
                  sort={sort}
                  onSort={handleSort}
                />
              </Table.Th>
              <Table.Th>Вендор</Table.Th>
              <Table.Th>Артикул</Table.Th>
              <Table.Th>
                <SortableHeader
                  label="Оценка"
                  field="rating"
                  sort={sort}
                  onSort={handleSort}
                />
              </Table.Th>
              <Table.Th>
                <SortableHeader
                  label="Цена, ₽"
                  field="price"
                  sort={sort}
                  onSort={handleSort}
                />
              </Table.Th>
              <Table.Th w={80} />
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{isLoading ? skeletonRows : rows}</Table.Tbody>
        </Table>
      </Box>

      {/* Пагинация */}
      <Group justify="space-between" mt="lg">
        <Text size="sm" c="dimmed">
          Показано{' '}
          <Text span fw={600}>
            {(page - 1) * PAGE_SIZE + 1}-
            {Math.min(page * PAGE_SIZE, data?.total ?? 0)}
          </Text>{' '}
          из {data?.total ?? 0}
        </Text>
        <Pagination
          total={totalPages}
          value={page}
          onChange={onPageChange}
          siblings={2}
        />
      </Group>
    </Box>
  );
}
