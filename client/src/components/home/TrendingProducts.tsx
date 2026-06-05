'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineFire, HiOutlineArrowRight } from 'react-icons/hi';
import Link from 'next/link';
import ProductCard from '@/components/ui/ProductCard';
import { Product } from '@/types';
import API from '@/lib/api';

export default function TrendingProducts() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get('/products/trending');
        setProducts(res.data || []);
      } catch {
        setProducts([]);
      }
    };
    fetchProducts();
  }, []);

  return (
    <section className="section-padding bg-dark-900/30">
      <div className="container-custom mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-8"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <HiOutlineFire className="w-5 h-5 text-accent-400" />
              <span className="text-sm font-medium text-accent-400 uppercase tracking-wider">Trending Now</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold">
              What&apos;s <span className="gradient-text">Hot</span>
            </h2>
          </div>
          <Link
            href="/product?trending=true"
            className="hidden sm:flex items-center gap-2 text-sm text-primary-400 hover:text-primary-300 transition-colors"
          >
            See More <HiOutlineArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product, i) => (
            <ProductCard key={product._id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
