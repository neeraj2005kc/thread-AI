'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { HiOutlineStar, HiOutlineHeart, HiOutlineShoppingBag, HiOutlineTruck, HiOutlineRefresh, HiOutlineShieldCheck, HiOutlineChevronRight } from 'react-icons/hi';
import { HiBolt } from 'react-icons/hi2';
import MainLayout from '@/components/layout/MainLayout';
import ProductCard from '@/components/ui/ProductCard';
import { Product, Review } from '@/types';
import { formatPrice, getDiscountPercent, cn } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useAuthStore } from '@/store/authStore';
import API from '@/lib/api';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');
  const [activeImage, setActiveImage] = useState('');

  const addItem = useCartStore((s) => s.addItem);
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlistStore();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!id) return;
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const [productRes, relatedRes, reviewsRes] = await Promise.all([
          API.get(`/products/${id}`),
          API.get(`/products/${id}/related`).catch(() => ({ data: [] })),
          API.get(`/reviews/${id}`).catch(() => ({ data: { reviews: [] } })),
        ]);
        setProduct(productRes.data);
        setRelated(relatedRes.data || []);
        setReviews(reviewsRes.data?.reviews || reviewsRes.data || []);
        if (productRes.data.sizes?.length) setSelectedSize(productRes.data.sizes[0]);
        if (productRes.data.colors?.length) setSelectedColor(productRes.data.colors[0].name);
        if (productRes.data.images?.length) setActiveImage(productRes.data.images[0]);
      } catch {
        toast.error('Product not found');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <MainLayout>
        <div className="section-padding">
          <div className="container-custom mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 animate-pulse">
              <div className="aspect-square bg-dark-800 rounded-2xl" />
              <div className="space-y-4">
                <div className="h-6 bg-dark-800 rounded w-1/3" />
                <div className="h-10 bg-dark-800 rounded w-3/4" />
                <div className="h-8 bg-dark-800 rounded w-1/4" />
                <div className="h-32 bg-dark-800 rounded" />
              </div>
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!product) return null;

  const wishlisted = isInWishlist(product._id);

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes.length > 0) {
      toast.error('Please select a size');
      return;
    }
    addItem(product, quantity, selectedSize, selectedColor);
    toast.success(`${product.name} added to cart`);
  };

  const handleWishlist = async () => {
    if (!isAuthenticated) { toast.error('Please sign in'); return; }
    try {
      if (wishlisted) { await removeFromWishlist(product._id); toast.success('Removed from wishlist'); }
      else { await addToWishlist(product._id); toast.success('Added to wishlist'); }
    } catch { toast.error('Failed to update wishlist'); }
  };

  const handleBuyNow = () => {
    if (!selectedSize && product.sizes.length > 0) {
      toast.error('Please select a size');
      return;
    }
    addItem(product, quantity, selectedSize, selectedColor);
    router.push('/checkout');
  };

  return (
    <MainLayout>
      <div className="section-padding !pt-6">
        <div className="container-custom mx-auto">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <HiOutlineChevronRight className="w-3 h-3" />
            <Link href="/product" className="hover:text-white transition-colors">Shop</Link>
            <HiOutlineChevronRight className="w-3 h-3" />
            <span className="text-gray-300">{product.name}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="aspect-square glass-card overflow-hidden rounded-2xl relative">
                {activeImage ? (
                  <img
                    src={activeImage}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-dark-800 to-dark-900 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
                        <HiOutlineShoppingBag className="w-12 h-12 text-gray-600" />
                      </div>
                      <p className="text-gray-600">{product.brand}</p>
                    </div>
                  </div>
                )}
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(img)}
                      className={cn(
                        'w-20 h-20 shrink-0 glass-card rounded-lg overflow-hidden border-2 transition-all',
                        activeImage === img ? 'border-primary-500 scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                      )}
                    >
                      <img
                        src={img}
                        alt={`${product.name} view ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <div>
                <p className="text-sm text-primary-400 uppercase tracking-wider mb-1">{product.brand}</p>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-white mb-3">{product.name}</h1>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <HiOutlineStar className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-white">{product.rating}</span>
                  </div>
                  <span className="text-sm text-gray-500">({product.numReviews} reviews)</span>
                  {product.isTrending && (
                    <span className="text-xs bg-primary-500/10 text-primary-400 px-2 py-0.5 rounded-full">Trending</span>
                  )}
                </div>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-white">{formatPrice(product.discountPrice || product.price)}</span>
                {product.discountPrice && (
                  <>
                    <span className="text-lg text-gray-500 line-through">{formatPrice(product.price)}</span>
                    <span className="text-sm font-semibold text-accent-400">-{getDiscountPercent(product.price, product.discountPrice)}%</span>
                  </>
                )}
              </div>

              <p className="text-gray-400 leading-relaxed">{product.shortDescription}</p>

              {product.colors.length > 0 && (
                <div>
                  <p className="text-sm text-gray-400 mb-2">Color: <span className="text-white">{selectedColor}</span></p>
                  <div className="flex gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={cn(
                          'w-8 h-8 rounded-full border-2 transition-all',
                          selectedColor === color.name ? 'border-primary-400 scale-110' : 'border-white/10 hover:border-white/30'
                        )}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>
              )}

              {product.sizes.length > 0 && (
                <div>
                  <p className="text-sm text-gray-400 mb-2">Size: <span className="text-white">{selectedSize}</span></p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                          'px-4 py-2 text-sm rounded-lg border transition-all',
                          selectedSize === size
                            ? 'border-primary-400 bg-primary-500/10 text-primary-400'
                            : 'border-white/10 text-gray-300 hover:border-white/30'
                        )}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3">
                <div className="flex items-center border border-white/10 rounded-lg">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 text-gray-400 hover:text-white">-</button>
                  <span className="px-3 text-white font-medium">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-2 text-gray-400 hover:text-white">+</button>
                </div>
                <button onClick={handleAddToCart} className="flex-1 btn-secondary flex items-center justify-center gap-2">
                  <HiOutlineShoppingBag className="w-5 h-5" /> Cart
                </button>
                <button onClick={handleBuyNow} className="flex-1 btn-primary flex items-center justify-center gap-2">
                  <HiBolt className="w-5 h-5" /> Buy Now
                </button>
                <button onClick={handleWishlist} className={cn('p-3 rounded-xl border transition-all', wishlisted ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'border-white/10 text-gray-400 hover:text-white')}>
                  <HiOutlineHeart className={cn('w-5 h-5', wishlisted && 'fill-current')} />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5">
                {[
                  { icon: HiOutlineTruck, text: 'Free Shipping' },
                  { icon: HiOutlineRefresh, text: '30-Day Returns' },
                  { icon: HiOutlineShieldCheck, text: 'Authentic' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="text-center">
                    <Icon className="w-5 h-5 text-gray-500 mx-auto mb-1" />
                    <p className="text-xs text-gray-500">{text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="mt-12">
            <div className="flex gap-1 border-b border-white/5 mb-6">
              {(['description', 'specs', 'reviews'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    'px-5 py-3 text-sm font-medium capitalize transition-all border-b-2',
                    activeTab === tab
                      ? 'text-primary-400 border-primary-400'
                      : 'text-gray-400 border-transparent hover:text-white'
                  )}
                >
                  {tab} {tab === 'reviews' && `(${product.numReviews})`}
                </button>
              ))}
            </div>

            {activeTab === 'description' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="prose prose-invert max-w-none">
                <p className="text-gray-300 leading-relaxed">{product.description}</p>
              </motion.div>
            )}

            {activeTab === 'specs' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  {product.specifications.map((spec) => (
                    <div key={spec.key} className="flex items-center justify-between py-2 border-b border-white/5">
                      <span className="text-sm text-gray-400">{spec.key}</span>
                      <span className="text-sm text-white">{spec.value}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between py-2 border-b border-white/5">
                    <span className="text-sm text-gray-400">Material</span>
                    <span className="text-sm text-white">{product.material || 'N/A'}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-white/5">
                    <span className="text-sm text-gray-400">Gender</span>
                    <span className="text-sm text-white capitalize">{product.gender}</span>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'reviews' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                {reviews.length > 0 ? reviews.map((review) => (
                  <div key={review._id} className="glass-card p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                        <span className="text-xs font-semibold text-white">{review.name?.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{review.name}</p>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <HiOutlineStar key={i} className={`w-3 h-3 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} />
                          ))}
                        </div>
                      </div>
                      {review.isVerified && <span className="text-[10px] bg-green-500/10 text-green-400 px-2 py-0.5 rounded-full ml-auto">Verified</span>}
                    </div>
                    <p className="text-sm text-gray-300">{review.comment}</p>
                  </div>
                )) : (
                  <div className="text-center py-12">
                    <p className="text-gray-400">No reviews yet. Be the first to review this product!</p>
                  </div>
                )}
              </motion.div>
            )}
          </div>

          {related.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-display font-bold mb-6">You May Also Like</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
                {related.map((p, i) => (
                  <ProductCard key={p._id} product={p} index={i} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
