import api from '@/lib/axios';

export const orderService = {
  list: (page = 1) => api.get('/order', { params: { page } }),
  get: (id) => api.get(`/order/${id}`),
  update: (id, data) => api.patch(`/order/${id}`, data),
  remove: (id) => api.delete(`/order/${id}`),
};
