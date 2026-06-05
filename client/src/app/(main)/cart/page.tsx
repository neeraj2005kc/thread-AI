'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { HiOutlineTrash, HiOutlineMinus, HiOutlinePlus, HiOutlineShoppingBag, HiOutlineArrowRight } from 'react-icons/hi';
import MainLayout from '@/components/layout/MainLayout';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal } = useCartStore();
  const subtotal = getSubtotal();
  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <MainLayout>
        <div className="section-padding">
          <div className="container-custom mx-auto text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-white/5 flex items-center justify-center">
              <HiOutlineShoppingBag className="w-12 h-12 text-gray-600" />
            </div>
            <h2 className="text-2xl font-display font-bold text-white mb-3">Your cart is empty</h2>
            <p className="text-gray-400 mb-6">Looks like you haven&apos;t added anything yet.</p>
            <Link href="/product" className="btn-primary inline-flex items-center gap-2">
              Start Shopping <HiOutlineArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="section-padding !pt-8">
        <div className="container-custom mx-auto">
          <h1 className="text-3xl font-display font-bold mb-8">Shopping <span className="gradient-text">Cart</span></h1>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.product._id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="glass-card p-4 flex gap-4"
                  >
                    <div className="w-20 h-24 sm:w-24 sm:h-28 shrink-0 rounded-xl bg-dark-800 overflow-hidden relative">
                      {item.product.images && item.product.images.length > 0 ? (
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <HiOutlineShoppingBag className="w-8 h-8 text-gray-600" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs text-gray-500 uppercase">{item.product.brand}</p>
                          <h3 className="text-sm font-medium text-white line-clamp-1">{item.product.name}</h3>
                          <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                            {item.size && <span>Size: {item.size}</span>}
                            {item.color && <span>Color: {item.color}</span>}
                          </div>
                        </div>
                        <button
                          onClick={() => removeItem(item.product._id)}
                          className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                        >
                          <HiOutlineTrash className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-white/10 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                            className="px-2.5 py-1 text-gray-400 hover:text-white"
                          >
                            <HiOutlineMinus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-sm text-white">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                            className="px-2.5 py-1 text-gray-400 hover:text-white"
                          >
                            <HiOutlinePlus className="w-3 h-3" />
                          </button>
                        </div>
                        <p className="font-semibold text-white">
                          {formatPrice((item.product.discountPrice || item.product.price) * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="lg:col-span-1">
              <div className="glass-card p-6 lg:sticky lg:top-28">
                <h3 className="text-lg font-semibold text-white mb-4">Order Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? <span className="text-green-400">Free</span> : formatPrice(shipping)}</span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-gray-600">Free shipping on orders above ₹999</p>
                  )}
                  <div className="border-t border-white/5 pt-3 flex justify-between text-white font-semibold text-base">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>
                <Link href="/checkout" className="btn-primary w-full mt-6 flex items-center justify-center gap-2">
                  Proceed to Checkout <HiOutlineArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/product" className="btn-secondary w-full mt-3 text-sm text-center block">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
