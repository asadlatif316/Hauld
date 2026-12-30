import { ProductsPage, CreateProductPage, EditProductPage } from '@/pages/admin/products';

export const productRoutes = {
  path: 'products',
  children: [
    { index: true, element: <ProductsPage /> },
    { path: 'new', element: <CreateProductPage /> },
    { path: ':id/edit', element: <EditProductPage /> },
  ],
};
