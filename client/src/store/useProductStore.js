import { create } from 'zustand';
import { productService } from '@/services/productService';
import toast from 'react-hot-toast';

import { initialProductState, defaultFilters } from '@/features/products/constants/defaults';

const useProductStore = create((set, get) => ({
  products: [],
  singleProduct: null,
  editDraft: null,
  isProductLoading: false,
  pagination: { currentPage: 1, numberOfPages: 1, totalProducts: 0 },
  isSubmitting: false,
  isDeleting: false,
  isEditing: false,
  mode: 'create',
  ...initialProductState,
  ...defaultFilters,
  filters: defaultFilters,
  setFilter: (field, value) => {
    set((state) => ({
      filters: {
        ...state.filters,
        [field]: value,
        page: field === 'page' ? value : 1,
      },
    }));
  },
  resetFilters: () => set({ filters: defaultFilters }),

  setIsEditing: (value) => set({ isEditing: value }),
  setMode: (value) => set({ mode: value }),
  update: (field, value) => {
    set({ [field]: value });
  },

  updateDraft: (field, value) =>
    set((s) => ({ editDraft: { ...s.editDraft, [field]: value } })),

  updateField: (field, value) => {
    get().mode === 'edit'
      ? get().updateDraft(field, value)
      : get().update(field, value);
  },

  reset: () => set(initialProductState),

  startEdit: () => {
    set({ editDraft: { ...get().singleProduct } });
  },

  cancelEdit: () => {
    set({ editDraft: null });
  },

  handleEdit: () => {
    get().startEdit();
    set({ isEditing: true });
  },

  handleCancelEdit: () => {
    get().cancelEdit();
    set({ isEditing: false });
  },

  fetchProducts: async () => {
    set({ isProductLoading: true });
    try {
      const { filters } = get();
      const params = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== ''),
      );
      const res = await productService.list(params);
      const { products, currentPage, numberOfPages, totalProducts } = res.data;

      set({
        products,
        pagination: { currentPage, numberOfPages, totalProducts },
      });
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || 'Failed to load products');
    } finally {
      set({ isProductLoading: false });
    }
  },
  addProduct: async (data) => {
    set({ isSubmitting: true });
    try {
      const res = await productService.create(data);
      toast.success('Published Successfully');
      return res.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not publish');
    } finally {
      set({ isSubmitting: false });
    }
  },

  deleteProduct: async (id) => {
    set({ isDeleting: true });
    try {
      await productService.remove(id);
      set((state) => ({
        products: state.products.filter((p) => p._id !== id),
      }));
      toast.success('Product Deleted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not delete product');
    } finally {
      set({ isDeleting: false });
    }
  },

  getSingleProduct: async (id) => {
    set({ isProductLoading: true });
    try {
      const product = await productService.get(id);
      set({ singleProduct: product.data.product });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Product not exist');
    } finally {
      set({ isProductLoading: false });
    }
  },

  editProduct: async () => {
    const { singleProduct, editDraft, isSubmitting } = get();
    if (isSubmitting || !singleProduct || !editDraft) return { ok: false };
    set({ isSubmitting: true });
    try {
      const res = await productService.update(editDraft._id, editDraft);
      console.log(res);

      set({
        singleProduct: res.data,
        editDraft: null,
        isEditing: false,
      });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update failed');
    } finally {
      set({ isSubmitting: false });
    }
  },
}));

export default useProductStore;
