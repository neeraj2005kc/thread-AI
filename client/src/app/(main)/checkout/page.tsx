'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineCheck, HiOutlineShoppingBag, HiOutlineTag } from 'react-icons/hi';
import MainLayout from '@/components/layout/MainLayout';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { formatPrice } from '@/lib/utils';
import API from '@/lib/api';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, clearCart } = useCartStore();
  const { user, isAuthenticated } = useAuthStore();
  const [step, setStep] = useState(1);
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [isPlacing, setIsPlacing] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && items.length === 0 && step !== 3) {
      router.push('/cart');
    }
  }, [mounted, items.length, step, router]);

  const subtotal = getSubtotal();
  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal - discount + shipping;

  const [form, setForm] = useState({
    fullName: user?.name || '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India',
    phone: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const applyCoupon = async () => {
    if (!couponCode) return;
    try {
      const res = await API.post('/orders/coupon', { code: couponCode, orderAmount: subtotal });
      if (res.data.valid) {
        setDiscount(res.data.discount);
        toast.success(`Coupon applied! You save ${formatPrice(res.data.discount)}`);
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Invalid coupon code');
    }
  };

  const handlePlaceOrder = async () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to place an order');
      router.push('/login');
      return;
    }
    if (!form.fullName || !form.street || !form.city || !form.state || !form.zipCode || !form.phone) {
      toast.error('Please fill in all shipping details');
      return;
    }

    setIsPlacing(true);
    try {
      const orderItems = items.map((item) => ({
        product: item.product._id,
        name: item.product.name,
        image: item.product.images[0] || '',
        price: item.product.discountPrice || item.product.price,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
      }));

      const res = await API.post('/orders', {
        orderItems,
        shippingAddress: form,
        paymentMethod: 'mock',
        couponCode: couponCode || undefined,
      });

      setOrderId(res.data._id);
      clearCart();
      setStep(3);
      toast.success('Order placed successfully!');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setIsPlacing(false);
    }
  };

  if (!mounted || (items.length === 0 && step !== 3)) {
    return (
      <MainLayout>
        <div className="section-padding">
          <div className="container-custom mx-auto text-center py-20">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center animate-pulse">
              <HiOutlineShoppingBag className="w-8 h-8 text-gray-600" />
            </div>
            <p className="text-gray-400">Loading...</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="section-padding !pt-8">
        <div className="container-custom mx-auto max-w-4xl">
          <h1 className="text-3xl font-display font-bold mb-8">Checkout</h1>

          <div className="flex items-center gap-4 mb-8">
            {['Shipping', 'Review', 'Confirmation'].map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${step > i + 1 ? 'bg-green-500 text-white' : step === i + 1 ? 'bg-primary-500 text-white' : 'bg-white/5 text-gray-500'}`}>
                  {step > i + 1 ? <HiOutlineCheck className="w-4 h-4" /> : i + 1}
                </div>
                <span className={`text-sm hidden sm:block ${step === i + 1 ? 'text-white' : 'text-gray-500'}`}>{s}</span>
                {i < 2 && <div className="w-12 h-px bg-white/10 hidden sm:block" />}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="shipping" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div className="glass-card p-6">
                  <h2 className="text-lg font-semibold text-white mb-4">Shipping Address</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="text-xs text-gray-400 mb-1 block">Full Name</label>
                      <input name="fullName" value={form.fullName} onChange={handleChange} className="input-field" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-xs text-gray-400 mb-1 block">Street Address</label>
                      <input name="street" value={form.street} onChange={handleChange} className="input-field" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">City</label>
                      <input name="city" value={form.city} onChange={handleChange} className="input-field" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">State</label>
                      <input name="state" value={form.state} onChange={handleChange} className="input-field" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">ZIP Code</label>
                      <input name="zipCode" value={form.zipCode} onChange={handleChange} className="input-field" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">Phone</label>
                      <input name="phone" value={form.phone} onChange={handleChange} className="input-field" />
                    </div>
                  </div>
                </div>
                <button onClick={() => setStep(2)} className="btn-primary w-full">Continue to Review</button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="review" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div className="glass-card p-6">
                  <h2 className="text-lg font-semibold text-white mb-4">Order Review</h2>
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.product._id} className="flex items-center gap-3 py-2 border-b border-white/5">
                        <div className="w-12 h-14 rounded-lg bg-dark-800 overflow-hidden relative shrink-0">
                          {item.product.images && item.product.images.length > 0 ? (
                            <img
                              src={item.product.images[0]}
                              alt={item.product.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <HiOutlineShoppingBag className="w-5 h-5 text-gray-600" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-white truncate">{item.product.name}</p>
                          <p className="text-xs text-gray-500">Qty: {item.quantity} {item.size ? `/ ${item.size}` : ''}</p>
                        </div>
                        <p className="text-sm font-medium text-white">{formatPrice((item.product.discountPrice || item.product.price) * item.quantity)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-card p-6">
                  <h3 className="text-sm font-semibold text-white mb-3">Have a coupon?</h3>
                  <div className="flex gap-2">
                    <input value={couponCode} onChange={(e) => setCouponCode(e.target.value.toUpperCase())} placeholder="Enter code" className="input-field !py-2 text-sm" />
                    <button onClick={applyCoupon} className="btn-secondary !px-4 !py-2 text-sm flex items-center gap-1">
                      <HiOutlineTag className="w-4 h-4" /> Apply
                    </button>
                  </div>
                  {discount > 0 && <p className="text-xs text-green-400 mt-2">Saving {formatPrice(discount)} with coupon {couponCode}</p>}
                </div>

                <div className="glass-card p-6">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-gray-400"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                    {discount > 0 && <div className="flex justify-between text-green-400"><span>Discount</span><span>-{formatPrice(discount)}</span></div>}
                    <div className="flex justify-between text-gray-400"><span>Shipping</span><span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span></div>
                    <div className="border-t border-white/5 pt-2 flex justify-between text-white font-semibold text-base"><span>Total</span><span>{formatPrice(total)}</span></div>
                  </div>
                </div>

                <div className="glass-card p-6">
                  <h3 className="text-sm font-semibold text-white mb-2">Payment Method</h3>
                  <div className="flex items-center gap-3 p-3 bg-primary-500/10 border border-primary-500/20 rounded-xl">
                    <HiOutlineCheck className="w-4 h-4 text-primary-400" />
                    <span className="text-sm text-primary-300">Mock Payment (Demo Mode)</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-secondary flex-1">Back</button>
                  <button onClick={handlePlaceOrder} disabled={isPlacing} className="btn-primary flex-1 disabled:opacity-50">
                    {isPlacing ? 'Placing Order...' : `Pay ${formatPrice(total)}`}
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="confirmation" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
                  <HiOutlineCheck className="w-10 h-10 text-green-400" />
                </div>
                <h2 className="text-2xl font-display font-bold text-white mb-2">Order Confirmed!</h2>
                <p className="text-gray-400 mb-2">Your order has been placed successfully.</p>
                <p className="text-sm text-gray-500 mb-8">Order ID: {orderId}</p>
                <div className="flex items-center justify-center gap-4">
                  <Link href="/dashboard/orders" className="btn-primary">View Orders</Link>
                  <Link href="/product" className="btn-secondary">Continue Shopping</Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </MainLayout>
  );
}
