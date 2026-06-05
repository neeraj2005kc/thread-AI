'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineSparkles } from 'react-icons/hi';
import DashboardLayout from '@/components/layout/DashboardLayout';
import ProductCard from '@/components/ui/ProductCard';
import { Product } from '@/types';
import API from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import Link from 'next/link';

export default function RecommendationsPage() {
  const { isAuthenticated } = useAuthStore();
  const [historyBased, setHistoryBased] = useState<Product[]>([]);
  const [trending, setTrending] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecs = async () => {
      try {
        if (isAuthenticated) {
          const res = await API.get('/ai/recommendations');
          setHistoryBased(res.data.basedOnHistory || []);
          setTrending(res.data.trending || []);
        } else {
          const res = await API.get('/products/trending');
          setTrending(res.data || []);
        }
      } catch {} finally { setLoading(false); }
    };
    fetchRecs();
  }, [isAuthenticated]);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-display font-bold flex items-center gap-2">
            <HiOutlineSparkles className="w-6 h-6 text-primary-400" />
            Recommended For You
          </h1>
          <p className="text-sm text-gray-400 mt-1">AI-curated picks based on your style and preferences</p>
        </div>

        {isAuthenticated && historyBased.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">Based on Your History</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {historyBased.map((product, i) => (
                <ProductCard key={product._id} product={product} index={i} />
              ))}
            </div>
          </div>
        )}

        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Trending Now</h2>
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="glass-card overflow-hidden animate-pulse">
                  <div className="aspect-[3/4] bg-dark-800" />
                </div>
              ))}
            </div>
          ) : trending.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {trending.map((product, i) => (
                <ProductCard key={product._id} product={product} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400">No recommendations yet. Start browsing to get personalized picks!</p>
              <Link href="/product" className="btn-primary text-sm mt-4 inline-block">Browse Products</Link>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
