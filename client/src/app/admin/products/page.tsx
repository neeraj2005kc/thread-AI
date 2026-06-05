'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineSearch } from 'react-icons/hi';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import API from '@/lib/api';
import toast from 'react-hot-toast';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', slug: '', description: '', shortDescription: '', price: '', discountPrice: '', brand: '', sku: '', stock: '', gender: 'unisex', sizes: '', tags: '', material: '', isFeatured: false, isTrending: false });

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get('/products?limit=50');
      setProducts(res.data.products || []);
    } catch {} finally { setLoading(false); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = {
        ...form,
        price: Number(form.price),
        discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined,
        stock: Number(form.stock),
        sizes: form.sizes.split(',').map(s => s.trim()).filter(Boolean),
        tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
        images: ['https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600'],
        colors: [{ name: 'Default', hex: '#000000' }],
        specifications: [],
        slug: form.slug || form.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
      };

      if (editingId) {
        await API.put(`/products/${editingId}`, data);
        toast.success('Product updated');
      } else {
        await API.post('/products', data);
        toast.success('Product created');
      }
      setShowForm(false);
      setEditingId(null);
      fetchProducts();
    } catch { toast.error('Failed to save product'); }
  };

  const handleEdit = (product: Product) => {
    setEditingId(product._id);
    setForm({
      name: product.name, slug: product.slug, description: product.description,
      shortDescription: product.shortDescription, price: String(product.price),
      discountPrice: product.discountPrice ? String(product.discountPrice) : '',
      brand: product.brand, sku: product.sku, stock: String(product.stock),
      gender: product.gender, sizes: product.sizes.join(', '),
      tags: product.tags.join(', '), material: product.material || '',
      isFeatured: product.isFeatured, isTrending: product.isTrending,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this product?')) return;
    try {
      await API.delete(`/products/${id}`);
      toast.success('Product deleted');
      fetchProducts();
    } catch { toast.error('Failed to delete'); }
  };

  return (
    <DashboardLayout type="admin">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-display font-bold">Products</h1>
          <button onClick={() => { setEditingId(null); setForm({ name: '', slug: '', description: '', shortDescription: '', price: '', discountPrice: '', brand: '', sku: '', stock: '', gender: 'unisex', sizes: '', tags: '', material: '', isFeatured: false, isTrending: false }); setShowForm(true); }} className="btn-primary text-sm flex items-center gap-2">
            <HiOutlinePlus className="w-4 h-4" /> Add Product
          </button>
        </div>

        {showForm && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
            <h3 className="text-lg font-semibold text-white mb-4">{editingId ? 'Edit' : 'Add'} Product</h3>
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
              <div><label className="text-xs text-gray-400 mb-1 block">Name</label><input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="input-field text-sm" required /></div>
              <div><label className="text-xs text-gray-400 mb-1 block">Brand</label><input value={form.brand} onChange={(e) => setForm({...form, brand: e.target.value})} className="input-field text-sm" required /></div>
              <div><label className="text-xs text-gray-400 mb-1 block">Price</label><input type="number" value={form.price} onChange={(e) => setForm({...form, price: e.target.value})} className="input-field text-sm" required /></div>
              <div><label className="text-xs text-gray-400 mb-1 block">Discount Price</label><input type="number" value={form.discountPrice} onChange={(e) => setForm({...form, discountPrice: e.target.value})} className="input-field text-sm" /></div>
              <div><label className="text-xs text-gray-400 mb-1 block">SKU</label><input value={form.sku} onChange={(e) => setForm({...form, sku: e.target.value})} className="input-field text-sm" required /></div>
              <div><label className="text-xs text-gray-400 mb-1 block">Stock</label><input type="number" value={form.stock} onChange={(e) => setForm({...form, stock: e.target.value})} className="input-field text-sm" required /></div>
              <div><label className="text-xs text-gray-400 mb-1 block">Sizes (comma-separated)</label><input value={form.sizes} onChange={(e) => setForm({...form, sizes: e.target.value})} placeholder="S, M, L, XL" className="input-field text-sm" /></div>
              <div><label className="text-xs text-gray-400 mb-1 block">Tags (comma-separated)</label><input value={form.tags} onChange={(e) => setForm({...form, tags: e.target.value})} className="input-field text-sm" /></div>
              <div className="sm:col-span-2"><label className="text-xs text-gray-400 mb-1 block">Short Description</label><input value={form.shortDescription} onChange={(e) => setForm({...form, shortDescription: e.target.value})} className="input-field text-sm" required /></div>
              <div className="sm:col-span-2"><label className="text-xs text-gray-400 mb-1 block">Full Description</label><textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} rows={3} className="input-field text-sm" required /></div>
              <div className="sm:col-span-2 flex items-center gap-4">
                <label className="flex items-center gap-2 text-sm text-gray-400"><input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({...form, isFeatured: e.target.checked})} /> Featured</label>
                <label className="flex items-center gap-2 text-sm text-gray-400"><input type="checkbox" checked={form.isTrending} onChange={(e) => setForm({...form, isTrending: e.target.checked})} /> Trending</label>
              </div>
              <div className="sm:col-span-2 flex gap-2">
                <button type="submit" className="btn-primary text-sm">{editingId ? 'Update' : 'Create'} Product</button>
                <button type="button" onClick={() => { setShowForm(false); setEditingId(null); }} className="btn-secondary text-sm">Cancel</button>
              </div>
            </form>
          </motion.div>
        )}

        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left text-xs text-gray-500 font-medium px-5 py-3">Product</th>
                  <th className="text-left text-xs text-gray-500 font-medium px-5 py-3">Brand</th>
                  <th className="text-left text-xs text-gray-500 font-medium px-5 py-3">Price</th>
                  <th className="text-left text-xs text-gray-500 font-medium px-5 py-3">Stock</th>
                  <th className="text-left text-xs text-gray-500 font-medium px-5 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="px-5 py-3">
                      <p className="text-white font-medium">{product.name}</p>
                      <p className="text-xs text-gray-500">SKU: {product.sku}</p>
                    </td>
                    <td className="px-5 py-3 text-gray-300">{product.brand}</td>
                    <td className="px-5 py-3">
                      <span className="text-white">{formatPrice(product.discountPrice || product.price)}</span>
                      {product.discountPrice && <span className="text-xs text-gray-500 line-through ml-1">{formatPrice(product.price)}</span>}
                    </td>
                    <td className="px-5 py-3"><span className={`text-sm ${product.stock < 10 ? 'text-red-400' : 'text-gray-300'}`}>{product.stock}</span></td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => handleEdit(product)} className="p-1.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg"><HiOutlinePencil className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(product._id)} className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg"><HiOutlineTrash className="w-4 h-4" /></button>
                      </div>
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
