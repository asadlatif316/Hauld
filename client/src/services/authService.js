import api from '@/lib/axios';

export const authService = {
  me: () => api.get('/auth/user/me'),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
};
