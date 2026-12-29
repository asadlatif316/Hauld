import api from '@/lib/axios';

export const productService = {
  list: (params) => api.get('/product', { params }),
  create: (data) => api.post('/product', data),
  remove: (id) => api.delete(`/product/${id}`),
  get: (id) => api.get(`/product/${id}`),
  update: (id, data) => api.post(`/product/${id}`, data),
};
