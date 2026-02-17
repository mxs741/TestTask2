import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, ProductFormValues } from '@/types/products.types';

type SortField = 'title' | 'price' | 'rating';

interface SortState {
  field: SortField | null;
  order: 'asc' | 'desc';
}

interface LocalProductsState {
  localProducts: Product[];
  nextId: number;
  sort: SortState;
  addProduct: (values: ProductFormValues) => void;
  removeProduct: (id: number) => void;
  clearProducts: () => void;
  setSort: (field: SortField) => void;
}

export type { SortField, SortState };

export const useLocalProducts = create<LocalProductsState>()(
  persist(
    (set, get) => ({
      localProducts: [],
      nextId: -1,
      sort: { field: null, order: 'asc' },

      addProduct: (values: ProductFormValues) => {
        const id = get().nextId;
        const product: Product = {
          id,
          title: values.title,
          brand: values.brand,
          sku: values.sku,
          rating: 0,
          price: Number(values.price) || 0,
          description: '',
          category: '',
          thumbnail: '',
        };

        set((state) => ({
          localProducts: [product, ...state.localProducts],
          nextId: state.nextId - 1,
        }));
      },

      removeProduct: (id: number) => {
        set((state) => ({
          localProducts: state.localProducts.filter((p) => p.id !== id),
        }));
      },

      clearProducts: () => {
        set({ localProducts: [], nextId: -1 });
      },

      setSort: (field: SortField) => {
        const current = get().sort;
        set({
          sort: {
            field,
            order:
              current.field === field && current.order === 'asc'
                ? 'desc'
                : 'asc',
          },
        });
      },
    }),
    {
      name: 'local-products',
    },
  ),
);
