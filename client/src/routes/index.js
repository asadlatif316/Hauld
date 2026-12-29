import { createBrowserRouter } from 'react-router-dom';
import { adminRoutes } from './admin';
import { authRoutes } from './auth';

export const router = createBrowserRouter([authRoutes, adminRoutes]);
