import { OrdersPage, CreateOrderPage, OrderDetailsPage } from '@/pages/admin/orders';

export const orderRoutes = {
  path: 'orders',
  children: [
    { index: true, element: <OrdersPage /> },
    { path: 'new', element: <CreateOrderPage /> },
    { path: ':id', element: <OrderDetailsPage /> },
  ],
};
