'use client';

import { Suspense, useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineSearch, HiOutlineAdjustments } from 'react-icons/hi';
import MainLayout from '@/components/layout/MainLayout';
import ProductCard from '@/components/ui/ProductCard';
import { Product, Category } from '@/types';
import API from '@/lib/api';
import { cn } from '@/lib/utils';

function ProductListingContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    gender: searchParams.get('gender') || '',
    minPrice: '',
    maxPrice: '',
    sort: 'newest',
    featured: searchParams.get('featured') || '',
    trending: searchParams.get('trending') || '',
  });

  useEffect(() => {
    API.get('/products/categories').then((res) => setCategories(res.data || [])).catch(() => {});
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.category) params.append('category', filters.category);
      if (filters.gender && filters.gender !== 'all') params.append('gender', filters.gender);
      if (filters.minPrice) params.append('minPrice', filters.minPrice);
      if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
      if (filters.sort) params.append('sort', filters.sort);
      if (filters.featured) params.append('featured', filters.featured);
      if (filters.trending) params.append('trending', filters.trending);
      params.append('page', page.toString());
      params.append('limit', '12');

      const res = await API.get(`/products?${params.toString()}`);
      setProducts(res.data.products || []);
      setTotal(res.data.total || 0);
      setPages(res.data.pages || 1);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSmartSearch = async () => {
    if (!filters.search) return;
    setLoading(true);
    try {
      const res = await API.post('/ai/search', { query: filters.search, limit: 12 });
      setProducts(res.data.products || []);
      setTotal((res.data.products || []).length);
      setPages(1);
    } catch {
      fetchProducts();
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setFilters({ search: '', category: '', gender: '', minPrice: '', maxPrice: '', sort: 'newest', featured: '', trending: '' });
    setPage(1);
  };

  const hasActiveFilters = filters.category || filters.gender || filters.minPrice || filters.maxPrice || filters.featured || filters.trending;

  return (
    <MainLayout>
      <div className="section-padding !pt-8">
        <div className="container-custom mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-display font-bold mb-2">
              Explore <span className="gradient-text">Products</span>
            </h1>
            <p className="text-gray-400">{total} products found</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            <div className="lg:hidden">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="btn-secondary flex items-center gap-2 w-full"
              >
                <HiOutlineAdjustments className="w-4 h-4" />
                {showFilters ? 'Hide Filters' : 'Show Filters'}
              </button>
            </div>

            <div className={`lg:w-64 shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              <div className="glass-card p-5 space-y-5 lg:sticky lg:top-28">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-white">Filters</h3>
                  {hasActiveFilters && (
                    <button onClick={clearFilters} className="text-xs text-primary-400 hover:text-primary-300">Clear All</button>
                  )}
                </div>

                <div>
                  <label className="text-xs text-gray-400 mb-1.5 block">Smart Search</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g., 'black shirt under 1000'"
                      value={filters.search}
                      onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                      onKeyDown={(e) => e.key === 'Enter' && handleSmartSearch()}
                      className="input-field !py-2 text-sm"
                    />
                    <button onClick={handleSmartSearch} className="btn-primary !px-3 !py-2">
                      <HiOutlineSearch className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-400 mb-1.5 block">Category</label>
                  <select
                    value={filters.category}
                    onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                    className="input-field !py-2 text-sm"
                  >
                    <option value="">All Categories</option>
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat.slug}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs text-gray-400 mb-1.5 block">Gender</label>
                  <div className="flex gap-2">
                    {['all', 'men', 'women', 'unisex'].map((g) => (
                      <button
                        key={g}
                        onClick={() => setFilters({ ...filters, gender: g })}
                        className={cn(
                          'flex-1 py-2 text-xs rounded-lg transition-all capitalize',
                          filters.gender === g
                            ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                            : 'bg-white/5 text-gray-400 border border-white/5 hover:bg-white/10'
                        )}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-400 mb-1.5 block">Price Range</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.minPrice}
                      onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                      className="input-field !py-2 text-sm"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.maxPrice}
                      onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                      className="input-field !py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-400 mb-1.5 block">Sort By</label>
                  <select
                    value={filters.sort}
                    onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                    className="input-field !py-2 text-sm"
                  >
                    <option value="newest">Newest</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                    <option value="popular">Most Popular</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex-1">
              {loading ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                  {Array.from({ length: 6 }).map((_, i) => (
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
              ) : products.length > 0 ? (
                <>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                    {products.map((product, i) => (
                      <ProductCard key={product._id} product={product} index={i} />
                    ))}
                  </div>

                  {pages > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-10">
                      <button
                        onClick={() => setPage(Math.max(1, page - 1))}
                        disabled={page === 1}
                        className="btn-secondary !py-2 !px-4 text-sm disabled:opacity-50"
                      >
                        Previous
                      </button>
                      <span className="text-sm text-gray-400">
                        Page {page} of {pages}
                      </span>
                      <button
                        onClick={() => setPage(Math.min(pages, page + 1))}
                        disabled={page === pages}
                        className="btn-secondary !py-2 !px-4 text-sm disabled:opacity-50"
                      >
                        Next
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-20">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-white/5 flex items-center justify-center">
                    <HiOutlineSearch className="w-8 h-8 text-gray-600" />
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">No products found</h3>
                  <p className="text-sm text-gray-400 mb-4">Try adjusting your filters or search terms</p>
                  <button onClick={clearFilters} className="btn-primary text-sm">Clear Filters</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default function ProductListingPage() {
  return (
    <Suspense fallback={
      <MainLayout>
        <div className="section-padding">
          <div className="container-custom mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="glass-card overflow-hidden animate-pulse">
                  <div className="aspect-[3/4] bg-dark-800" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </MainLayout>
    }>
      <ProductListingContent />
    </Suspense>
  );
}
