'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineUser, HiOutlineMail, HiOutlinePhone, HiOutlineCalendar } from 'react-icons/hi';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { useAuthStore } from '@/store/authStore';
import { User } from '@/types';
import API from '@/lib/api';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [profile, setProfile] = useState<User | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', 'preferences.gender': '', 'preferences.ageRange': '', 'preferences.style': '', 'preferences.budget': '' });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get('/auth/profile');
        setProfile(res.data);
        setForm({
          name: res.data.name || '',
          phone: res.data.phone || '',
          'preferences.gender': res.data.preferences?.gender || '',
          'preferences.ageRange': res.data.preferences?.ageRange || '',
          'preferences.style': res.data.preferences?.style || '',
          'preferences.budget': res.data.preferences?.budget || '',
        });
      } catch {}
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    try {
      const data: any = { name: form.name, phone: form.phone, preferences: { gender: form['preferences.gender'], ageRange: form['preferences.ageRange'], style: form['preferences.style'], budget: form['preferences.budget'] } };
      const res = await API.put('/auth/profile', data);
      setProfile(res.data);
      setIsEditing(false);
      toast.success('Profile updated');
    } catch { toast.error('Failed to update profile'); }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-display font-bold">My Profile</h1>
          <button onClick={() => isEditing ? handleSave() : setIsEditing(true)} className={isEditing ? 'btn-primary text-sm' : 'btn-secondary text-sm'}>
            {isEditing ? 'Save Changes' : 'Edit Profile'}
          </button>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">{profile?.name?.charAt(0) || 'U'}</span>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">{profile?.name || user?.name}</h2>
              <p className="text-sm text-gray-400">{profile?.email || user?.email}</p>
              <span className={`inline-block text-xs mt-1 px-2 py-0.5 rounded-full ${profile?.role === 'admin' ? 'bg-primary-500/10 text-primary-400' : 'bg-white/5 text-gray-400'}`}>
                {profile?.role || user?.role}
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Full Name</label>
              {isEditing ? (
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" />
              ) : (
                <p className="text-white flex items-center gap-2"><HiOutlineUser className="w-4 h-4 text-gray-500" />{profile?.name}</p>
              )}
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Email</label>
              <p className="text-gray-400 flex items-center gap-2"><HiOutlineMail className="w-4 h-4 text-gray-500" />{profile?.email}</p>
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Phone</label>
              {isEditing ? (
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" placeholder="Add phone number" />
              ) : (
                <p className="text-gray-400 flex items-center gap-2"><HiOutlinePhone className="w-4 h-4 text-gray-500" />{profile?.phone || 'Not set'}</p>
              )}
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Member Since</label>
              <p className="text-gray-400 flex items-center gap-2"><HiOutlineCalendar className="w-4 h-4 text-gray-500" />{profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : 'N/A'}</p>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Style Preferences</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Gender</label>
              {isEditing ? (
                <select value={form['preferences.gender']} onChange={(e) => setForm({ ...form, 'preferences.gender': e.target.value })} className="input-field">
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="non-binary">Non-Binary</option>
                </select>
              ) : (
                <p className="text-white capitalize">{profile?.preferences?.gender || 'Not set'}</p>
              )}
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Age Range</label>
              {isEditing ? (
                <select value={form['preferences.ageRange']} onChange={(e) => setForm({ ...form, 'preferences.ageRange': e.target.value })} className="input-field">
                  <option value="">Select</option>
                  <option value="18-24">18-24</option>
                  <option value="25-34">25-34</option>
                  <option value="35-44">35-44</option>
                  <option value="45+">45+</option>
                </select>
              ) : (
                <p className="text-white">{profile?.preferences?.ageRange || 'Not set'}</p>
              )}
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Preferred Style</label>
              {isEditing ? (
                <select value={form['preferences.style']} onChange={(e) => setForm({ ...form, 'preferences.style': e.target.value })} className="input-field">
                  <option value="">Select</option>
                  <option value="casual">Casual</option>
                  <option value="formal">Formal</option>
                  <option value="streetwear">Streetwear</option>
                  <option value="minimal">Minimal</option>
                  <option value="bohemian">Bohemian</option>
                </select>
              ) : (
                <p className="text-white capitalize">{profile?.preferences?.style || 'Not set'}</p>
              )}
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Budget</label>
              {isEditing ? (
                <select value={form['preferences.budget']} onChange={(e) => setForm({ ...form, 'preferences.budget': e.target.value })} className="input-field">
                  <option value="">Select</option>
                  <option value="budget">Budget-Friendly</option>
                  <option value="mid-range">Mid-Range</option>
                  <option value="premium">Premium</option>
                </select>
              ) : (
                <p className="text-white capitalize">{profile?.preferences?.budget || 'Not set'}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
