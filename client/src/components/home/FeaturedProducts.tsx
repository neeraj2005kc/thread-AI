'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineArrowRight } from 'react-icons/hi';
import Link from 'next/link';
import ProductCard from '@/components/ui/ProductCard';
import { Product } from '@/types';
import API from '@/lib/api';

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get('/products/featured');
        setProducts(res.data || []);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <section className="section-padding">
      <div className="container-custom mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-8"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-2">
              Featured <span className="gradient-text">Collection</span>
            </h2>
            <p className="text-gray-400">Handpicked pieces for the season</p>
          </div>
          <Link
            href="/product?featured=true"
            className="hidden sm:flex items-center gap-2 text-sm text-primary-400 hover:text-primary-300 transition-colors"
          >
            View All <HiOutlineArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="glass-card overflow-hidden animate-pulse">
                <div className="aspect-[3/4] bg-dark-800" />
                <div className="p-4 space-y-3">
                  <div className="h-3 bg-dark-800 rounded w-1/3" />
                  <div className="h-4 bg-dark-800 rounded w-3/4" />
                  <div className="h-4 bg-dark-800 rounded w-1/4" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product, i) => (
              <ProductCard key={product._id} product={product} index={i} />
            ))}
          </div>
        )}

        <div className="sm:hidden mt-6 text-center">
          <Link href="/product" className="btn-secondary text-sm">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
