'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Product } from '@/types';
import { formatPrice, getDiscountPercent } from '@/lib/utils';
import { HiHeart, HiOutlineHeart, HiShoppingBag, HiOutlineShoppingBag, HiStar } from 'react-icons/hi';
import { HiBolt } from 'react-icons/hi2';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlistStore();
  const { isAuthenticated } = useAuthStore();
  const wishlisted = isInWishlist(product._id);
  const discountPct = product.discountPrice
    ? getDiscountPercent(product.price, product.discountPrice)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1, product.sizes[0], product.colors[0]?.name);
    toast.success(`Added to cart!`);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1, product.sizes[0], product.colors[0]?.name);
    router.push('/checkout');
  };

  const handleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      toast.error('Please sign in to save items');
      return;
    }
    try {
      if (wishlisted) {
        await removeFromWishlist(product._id);
        toast.success('Removed from wishlist');
      } else {
        await addToWishlist(product._id);
        toast.success('Saved to wishlist');
      }
    } catch {
      toast.error('Failed to update wishlist');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.35 }}
    >
      <Link href={`/product/${product.slug || product._id}`} className="group block">
        <div className="glass-card card-hover overflow-hidden flex flex-col h-full">
          {/* Image area */}
          <div className="relative aspect-[3/4] overflow-hidden bg-dark-900 shrink-0">
            {product.images && product.images.length > 0 ? (
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            ) : (
              /* Product image placeholder */
              <div className="w-full h-full bg-gradient-to-br from-dark-800 to-dark-900 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                <div className="text-center opacity-40">
                  <HiOutlineShoppingBag className="w-12 h-12 mx-auto mb-1 text-gray-500" />
                  <p className="text-[10px] text-gray-600 uppercase tracking-widest">{product.brand}</p>
                </div>
              </div>
            )}

            {/* Discount badge */}
            {discountPct > 0 && (
              <div className="absolute top-2.5 left-2.5 bg-accent-500 text-white text-xs font-bold px-2 py-0.5 rounded-md shadow-lg">
                -{discountPct}%
              </div>
            )}

            {/* Trending badge */}
            {product.isTrending && (
              <div className="absolute top-2.5 right-10 bg-primary-600/90 text-white text-[10px] font-semibold px-2 py-0.5 rounded-md uppercase tracking-wider">
                🔥 Hot
              </div>
            )}

            {/* Wishlist button — always visible */}
            <button
              onClick={handleWishlist}
              className={`absolute top-2.5 right-2.5 p-1.5 rounded-lg backdrop-blur-sm transition-all duration-200 shadow-md ${
                wishlisted
                  ? 'bg-red-500 text-white scale-110'
                  : 'bg-black/50 text-gray-300 hover:bg-red-500/80 hover:text-white hover:scale-110'
              }`}
              title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              {wishlisted ? (
                <HiHeart className="w-4 h-4" />
              ) : (
                <HiOutlineHeart className="w-4 h-4" />
              )}
            </button>

            {/* Action buttons on hover */}
            <div className="absolute bottom-0 left-0 right-0 p-2.5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex gap-2">
              <button
                onClick={handleAddToCart}
                className="flex-1 btn-secondary !py-2 text-xs flex items-center justify-center gap-1.5 !rounded-lg"
              >
                <HiShoppingBag className="w-3.5 h-3.5" />
                Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 btn-primary !py-2 text-xs flex items-center justify-center gap-1.5 !rounded-lg"
              >
                <HiBolt className="w-3.5 h-3.5" />
                Buy Now
              </button>
            </div>
          </div>

          {/* Info area */}
          <div className="p-3 flex flex-col gap-1">
            <p className="text-[10px] text-gray-500 uppercase tracking-wider font-medium">{product.brand}</p>
            <h3 className="text-sm font-medium text-white group-hover:text-primary-400 transition-colors line-clamp-1 leading-snug">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1 mt-0.5">
              <HiStar className="w-3 h-3 text-yellow-400 fill-current" />
              <span className="text-xs text-gray-300 font-medium">{product.rating}</span>
              <span className="text-xs text-gray-600">({product.numReviews})</span>
            </div>

            {/* Price row */}
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm font-bold text-white">
                {formatPrice(product.discountPrice ?? product.price)}
              </span>
              {product.discountPrice && (
                <span className="text-xs text-gray-500 line-through">
                  {formatPrice(product.price)}
                </span>
              )}
              {discountPct > 0 && (
                <span className="text-xs text-green-400 font-semibold ml-auto">
                  Save {discountPct}%
                </span>
              )}
            </div>

            {/* Color swatches */}
            {product.colors.length > 0 && (
              <div className="flex items-center gap-1 mt-1.5">
                {product.colors.slice(0, 5).map((color) => (
                  <div
                    key={color.name}
                    className="w-3 h-3 rounded-full border border-white/20 shadow-sm"
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
                {product.colors.length > 5 && (
                  <span className="text-[10px] text-gray-500">+{product.colors.length - 5}</span>
                )}
              </div>
            )}

            {/* Sizes preview */}
            {product.sizes.length > 0 && (
              <div className="flex items-center gap-1 mt-1 flex-wrap">
                {product.sizes.slice(0, 4).map((size) => (
                  <span key={size} className="text-[9px] text-gray-500 border border-white/10 px-1 py-0.5 rounded">
                    {size}
                  </span>
                ))}
                {product.sizes.length > 4 && (
                  <span className="text-[9px] text-gray-600">+{product.sizes.length - 4}</span>
                )}
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
