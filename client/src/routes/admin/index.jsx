import { AdminLayout } from '@/layouts';
import { DashboardPage } from '@/pages/admin/dashboard';
import { MessagesPage } from '@/pages/admin/messages';
import { SettingsPage } from '@/pages/admin/settings';
import { ProtectedRoute } from '../guards';
import { productRoutes } from './productRoutes';
import { orderRoutes } from './orderRoutes';

export const adminRoutes = {
  path: '/dashboard',
  element: (
    <ProtectedRoute>
      <AdminLayout />
    </ProtectedRoute>
  ),
  children: [
    { index: true, element: <DashboardPage /> },
    productRoutes,
    orderRoutes,
    { path: 'settings', element: <SettingsPage /> },
    { path: 'messages', element: <MessagesPage /> },
  ],
};
