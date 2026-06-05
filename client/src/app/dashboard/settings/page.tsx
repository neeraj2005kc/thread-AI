'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { useAuthStore } from '@/store/authStore';
import API from '@/lib/api';
import toast from 'react-hot-toast';

export default function SettingsPage() {
  const { user } = useAuthStore();
  const [form, setForm] = useState({
    name: '', phone: '',
    'preferences.gender': '', 'preferences.ageRange': '', 'preferences.style': '', 'preferences.budget': '',
  });
  const [addresses, setAddresses] = useState<any[]>([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addressForm, setAddressForm] = useState({ label: '', street: '', city: '', state: '', zipCode: '', country: 'India', isDefault: false });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get('/auth/profile');
        setForm({
          name: res.data.name || '', phone: res.data.phone || '',
          'preferences.gender': res.data.preferences?.gender || '',
          'preferences.ageRange': res.data.preferences?.ageRange || '',
          'preferences.style': res.data.preferences?.style || '',
          'preferences.budget': res.data.preferences?.budget || '',
        });
        setAddresses(res.data.addresses || []);
      } catch {}
    };
    fetchProfile();
  }, []);

  const handleSaveProfile = async () => {
    try {
      await API.put('/auth/profile', {
        name: form.name, phone: form.phone,
        preferences: { gender: form['preferences.gender'], ageRange: form['preferences.ageRange'], style: form['preferences.style'], budget: form['preferences.budget'] },
      });
      toast.success('Profile updated');
    } catch { toast.error('Failed to update'); }
  };

  const handleAddAddress = async () => {
    try {
      const res = await API.post('/auth/address', addressForm);
      setAddresses(res.data.addresses || []);
      setShowAddressForm(false);
      setAddressForm({ label: '', street: '', city: '', state: '', zipCode: '', country: 'India', isDefault: false });
      toast.success('Address added');
    } catch { toast.error('Failed to add address'); }
  };

  const handleDeleteAddress = async (addressId: string) => {
    try {
      const res = await API.delete(`/auth/address/${addressId}`);
      setAddresses(res.data.addresses || []);
      toast.success('Address removed');
    } catch { toast.error('Failed to remove address'); }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-display font-bold">Account Settings</h1>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Personal Information</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Name</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Phone</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" />
            </div>
          </div>
          <button onClick={handleSaveProfile} className="btn-primary text-sm mt-4">Save Changes</button>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Saved Addresses</h3>
          {addresses.length > 0 ? (
            <div className="space-y-3">
              {addresses.map((addr: any) => (
                <div key={addr._id} className="flex items-start justify-between p-3 bg-white/5 rounded-xl">
                  <div>
                    <p className="text-sm font-medium text-white">{addr.label}</p>
                    <p className="text-xs text-gray-400">{addr.street}, {addr.city}, {addr.state} - {addr.zipCode}</p>
                    {addr.isDefault && <span className="text-[10px] bg-primary-500/10 text-primary-400 px-2 py-0.5 rounded-full mt-1 inline-block">Default</span>}
                  </div>
                  <button onClick={() => handleDeleteAddress(addr._id)} className="text-xs text-red-400 hover:text-red-300">Remove</button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">No saved addresses</p>
          )}

          {showAddressForm ? (
            <div className="mt-4 p-4 bg-white/5 rounded-xl space-y-3">
              <div className="grid sm:grid-cols-2 gap-3">
                <input placeholder="Label (e.g., Home)" value={addressForm.label} onChange={(e) => setAddressForm({ ...addressForm, label: e.target.value })} className="input-field !py-2 text-sm" />
                <input placeholder="Street" value={addressForm.street} onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })} className="input-field !py-2 text-sm" />
                <input placeholder="City" value={addressForm.city} onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })} className="input-field !py-2 text-sm" />
                <input placeholder="State" value={addressForm.state} onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })} className="input-field !py-2 text-sm" />
                <input placeholder="ZIP Code" value={addressForm.zipCode} onChange={(e) => setAddressForm({ ...addressForm, zipCode: e.target.value })} className="input-field !py-2 text-sm" />
                <label className="flex items-center gap-2 text-sm text-gray-400">
                  <input type="checkbox" checked={addressForm.isDefault} onChange={(e) => setAddressForm({ ...addressForm, isDefault: e.target.checked })} className="rounded" />
                  Set as default
                </label>
              </div>
              <div className="flex gap-2">
                <button onClick={handleAddAddress} className="btn-primary text-sm">Save Address</button>
                <button onClick={() => setShowAddressForm(false)} className="btn-secondary text-sm">Cancel</button>
              </div>
            </div>
          ) : (
            <button onClick={() => setShowAddressForm(true)} className="btn-secondary text-sm mt-4">Add New Address</button>
          )}
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-2">Danger Zone</h3>
          <p className="text-sm text-gray-400 mb-4">Once you delete your account, there is no going back.</p>
          <button className="text-sm text-red-400 border border-red-500/20 px-4 py-2 rounded-xl hover:bg-red-500/10 transition-all">Delete Account</button>
        </div>
      </div>
    </DashboardLayout>
  );
}
