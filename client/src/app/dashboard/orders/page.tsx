'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineClipboardList, HiOutlineExternalLink } from 'react-icons/hi';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Order } from '@/types';
import { formatPrice, getStatusColor, cn } from '@/lib/utils';
import API from '@/lib/api';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get('/orders');
        setOrders(res.data.orders || []);
      } catch {} finally { setLoading(false); }
    };
    fetchOrders();
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-display font-bold">My Orders</h1>

        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="glass-card p-5 animate-pulse">
                <div className="h-4 bg-dark-800 rounded w-1/3 mb-3" />
                <div className="h-3 bg-dark-800 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-16">
            <HiOutlineClipboardList className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">No orders yet</h3>
            <p className="text-sm text-gray-400">Your order history will appear here</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, i) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-5"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-sm text-gray-400">Order #{order._id.slice(-8).toUpperCase()}</p>
                    <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                  </div>
                  <span className={cn('text-xs px-2.5 py-1 rounded-full capitalize', getStatusColor(order.status))}>
                    {order.status}
                  </span>
                </div>
                <div className="space-y-2 mb-3">
                  {order.orderItems.map((item, j) => (
                    <div key={j} className="flex items-center justify-between text-sm">
                      <span className="text-gray-300">{item.name} x{item.quantity}</span>
                      <span className="text-gray-400">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/5 pt-3 flex items-center justify-between">
                  <span className="text-sm text-gray-400">Total</span>
                  <span className="font-semibold text-white">{formatPrice(order.totalPrice)}</span>
                </div>
                {order.trackingNumber && (
                  <div className="mt-2 text-xs text-gray-500 flex items-center gap-1">
                    <HiOutlineExternalLink className="w-3 h-3" />
                    Tracking: {order.trackingNumber}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
