/** Продукт из DummyJSON API */
export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  brand: string;
  sku: string;
  thumbnail: string;
}

/** Ответ GET /products с пагинацией */
export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

/** Параметры запроса продуктов */
export interface ProductsQueryParams {
  limit: number;
  skip: number;
  sortBy?: keyof Product;
  order?: 'asc' | 'desc';
  search?: string;
}

/** Форма добавления продукта (локальная, без API) */
export interface ProductFormValues {
  title: string;
  brand: string;
  sku: string;
  price: number | '';
}
