'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineShoppingBag, HiOutlineUsers, HiOutlineCollection, HiOutlineCurrencyDollar } from 'react-icons/hi';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { DashboardStats } from '@/types';
import { formatPrice } from '@/lib/utils';
import API from '@/lib/api';

export default function AdminPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await API.get('/admin/stats');
        setStats(res.data);
      } catch {} finally { setLoading(false); }
    };
    fetchStats();
  }, []);

  const statCards = [
    { label: 'Total Revenue', value: formatPrice(stats?.totalRevenue || 0), icon: HiOutlineCurrencyDollar, color: 'from-green-500/20 to-green-900/20', iconColor: 'text-green-400' },
    { label: 'Total Orders', value: stats?.totalOrders || 0, icon: HiOutlineShoppingBag, color: 'from-primary-500/20 to-primary-900/20', iconColor: 'text-primary-400' },
    { label: 'Total Products', value: stats?.totalProducts || 0, icon: HiOutlineCollection, color: 'from-blue-500/20 to-blue-900/20', iconColor: 'text-blue-400' },
    { label: 'Total Users', value: stats?.totalUsers || 0, icon: HiOutlineUsers, color: 'from-accent-500/20 to-accent-900/20', iconColor: 'text-accent-400' },
  ];

  return (
    <DashboardLayout type="admin">
      <div className="space-y-6">
        <h1 className="text-2xl font-display font-bold">Admin Overview</h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-5"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                  <card.icon className={`w-5 h-5 ${card.iconColor}`} />
                </div>
                <span className="text-sm text-gray-400">{card.label}</span>
              </div>
              <p className="text-2xl font-bold text-white">{card.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Orders</h3>
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-12 bg-dark-800 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : stats?.recentOrders && stats.recentOrders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left text-xs text-gray-500 font-medium pb-3">Order ID</th>
                    <th className="text-left text-xs text-gray-500 font-medium pb-3">Customer</th>
                    <th className="text-left text-xs text-gray-500 font-medium pb-3">Total</th>
                    <th className="text-left text-xs text-gray-500 font-medium pb-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders.map((order: any) => (
                    <tr key={order._id} className="border-b border-white/5">
                      <td className="py-3 text-gray-300">#{order._id?.slice(-8).toUpperCase()}</td>
                      <td className="py-3 text-gray-300">{typeof order.user === 'object' ? order.user?.name : 'N/A'}</td>
                      <td className="py-3 text-white font-medium">{formatPrice(order.totalPrice)}</td>
                      <td className="py-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${
                          order.status === 'delivered' ? 'bg-green-500/20 text-green-400' :
                          order.status === 'shipped' ? 'bg-blue-500/20 text-blue-400' :
                          order.status === 'cancelled' ? 'bg-red-500/20 text-red-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-gray-500">No recent orders</p>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
