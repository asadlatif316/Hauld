import { create } from 'zustand';
import { authService } from '@/services/authService';
import toast from 'react-hot-toast';

const useAuthStore = create((set) => ({
  user: null,
  isLoggingIn: false,
  isCheckingAuth: true,

  checkAuth: async () => {
    try {
      const res = await authService.me();
      set({ user: res.data });
    } catch {
      set({ user: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  login: async (data) => {
    set({ isLoggingIn: true });
    try {
      const res = await authService.login(data);
      set({ user: res.data });
    } catch (error) {
      console.log(error);
    } finally {
      set({ isLoggingIn: false });
    }
  },

  logout: async () => {
    try {
      await authService.logout();
      set({ user: null });
      toast.success('Logged out');
    } catch (error) {
      console.log(error);
      toast.error('Error in logging out');
    }
  },
}));

export default useAuthStore;
