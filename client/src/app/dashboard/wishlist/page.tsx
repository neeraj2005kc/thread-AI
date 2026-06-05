'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineHeart, HiOutlineTrash, HiOutlineShoppingBag } from 'react-icons/hi';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { useWishlistStore } from '@/store/wishlistStore';
import { useCartStore } from '@/store/cartStore';
import ProductCard from '@/components/ui/ProductCard';
import { formatPrice } from '@/lib/utils';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function WishlistPage() {
  const { items, fetchWishlist, removeFromWishlist } = useWishlistStore();
  const addItem = useCartStore((s) => s.addItem);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      await fetchWishlist();
      setLoading(false);
    };
    load();
  }, [fetchWishlist]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-display font-bold">My Wishlist</h1>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="glass-card overflow-hidden animate-pulse">
                <div className="aspect-[3/4] bg-dark-800" />
                <div className="p-4 space-y-2">
                  <div className="h-3 bg-dark-800 rounded w-1/2" />
                  <div className="h-4 bg-dark-800 rounded w-3/4" />
                </div>
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-16">
            <HiOutlineHeart className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">Your wishlist is empty</h3>
            <p className="text-sm text-gray-400 mb-4">Save items you love for later</p>
            <Link href="/product" className="btn-primary text-sm">Browse Products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
            {items.map((product, i) => (
              <ProductCard key={product._id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
