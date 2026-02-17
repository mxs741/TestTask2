import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { productsApi } from '@/api/products.api';
import type { ProductsQueryParams } from '@/types/products.types';

const PRODUCTS_KEY = 'products';

/**
 * Хук для получения списка продуктов.
 *
 * keepPreviousData - чтобы таблица не моргала при смене страницы,
 * данные предыдущей страницы остаются на экране до загрузки новых.
 */
export function useProducts(params: ProductsQueryParams) {
  return useQuery({
    queryKey: [PRODUCTS_KEY, params],
    queryFn: () => productsApi.getAll(params).then((res) => res.data),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 2,
  });
}
