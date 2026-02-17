import { api } from './axios';
import type {
  ProductsResponse,
  ProductsQueryParams,
} from '@/types/products.types';

export const productsApi = {
  getAll(params: ProductsQueryParams) {
    const { search, ...rest } = params;
    const endpoint = search ? '/products/search' : '/products';

    return api.get<ProductsResponse>(endpoint, {
      params: {
        ...rest,
        ...(search && { q: search }),
        select: 'id,title,category,price,rating,brand,sku,thumbnail',
      },
    });
  },
};
