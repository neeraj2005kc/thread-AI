import { create } from 'zustand';
import API from '@/lib/api';
import { Product } from '@/types';

interface WishlistState {
  items: Product[];
  isLoading: boolean;
  fetchWishlist: () => Promise<void>;
  addToWishlist: (productId: string) => Promise<void>;
  removeFromWishlist: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()((set, get) => ({
  items: [],
  isLoading: false,

  fetchWishlist: async () => {
    set({ isLoading: true });
    try {
      const res = await API.get('/wishlist');
      set({ items: res.data.products || [], isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  addToWishlist: async (productId) => {
    try {
      await API.post('/wishlist', { productId });
      await get().fetchWishlist();
    } catch (error) {
      throw error;
    }
  },

  removeFromWishlist: async (productId) => {
    try {
      await API.delete(`/wishlist/${productId}`);
      set({ items: get().items.filter((p) => p._id !== productId) });
    } catch (error) {
      throw error;
    }
  },

  isInWishlist: (productId) => {
    return get().items.some((p) => p._id === productId);
  },
}));
