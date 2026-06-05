'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Order } from '@/types';
import { formatPrice, getStatusColor, cn } from '@/lib/utils';
import API from '@/lib/api';
import toast from 'react-hot-toast';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get('/orders/admin/all?limit=50');
        setOrders(res.data.orders || []);
      } catch {} finally { setLoading(false); }
    };
    fetchOrders();
  }, []);

  const updateStatus = async (orderId: string, status: string) => {
    try {
      await API.put(`/orders/admin/${orderId}`, { status });
      toast.success(`Order status updated to ${status}`);
      setOrders(orders.map(o => o._id === orderId ? { ...o, status: status as any } : o));
    } catch { toast.error('Failed to update status'); }
  };

  return (
    <DashboardLayout type="admin">
      <div className="space-y-6">
        <h1 className="text-2xl font-display font-bold">Order Management</h1>
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left text-xs text-gray-500 font-medium px-5 py-3">Order</th>
                  <th className="text-left text-xs text-gray-500 font-medium px-5 py-3">Customer</th>
                  <th className="text-left text-xs text-gray-500 font-medium px-5 py-3">Items</th>
                  <th className="text-left text-xs text-gray-500 font-medium px-5 py-3">Total</th>
                  <th className="text-left text-xs text-gray-500 font-medium px-5 py-3">Status</th>
                  <th className="text-left text-xs text-gray-500 font-medium px-5 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="px-5 py-3 text-gray-300">#{order._id.slice(-8).toUpperCase()}</td>
                    <td className="px-5 py-3 text-gray-300">{typeof order.user === 'object' ? order.user?.name : 'N/A'}</td>
                    <td className="px-5 py-3 text-gray-400">{order.orderItems.length} items</td>
                    <td className="px-5 py-3 text-white font-medium">{formatPrice(order.totalPrice)}</td>
                    <td className="px-5 py-3">
                      <span className={cn('text-xs px-2.5 py-1 rounded-full capitalize', getStatusColor(order.status))}>{order.status}</span>
                    </td>
                    <td className="px-5 py-3">
                      <select
                        value={order.status}
                        onChange={(e) => updateStatus(order._id, e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-xs text-gray-300 focus:outline-none focus:border-primary-500/50"
                      >
                        <option value="processing">Processing</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
