'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineSparkles, HiOutlineLightningBolt } from 'react-icons/hi';
import MainLayout from '@/components/layout/MainLayout';
import API from '@/lib/api';
import toast from 'react-hot-toast';

export default function AIStylistPage() {
  const [form, setForm] = useState({ gender: 'male', age: '22', occasion: 'casual', budget: 'mid-range', preferredStyle: '' });
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAdvice('');
    try {
      const res = await API.post('/ai/stylist', { ...form, age: Number(form.age) });
      setAdvice(res.data.advice);
    } catch {
      toast.error('Failed to get styling advice');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="section-padding">
        <div className="container-custom mx-auto max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-1.5 mb-4">
              <HiOutlineSparkles className="w-4 h-4 text-primary-400" />
              <span className="text-xs font-medium text-primary-300">AI-Powered</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold mb-3">
              AI Fashion <span className="gradient-text">Stylist</span>
            </h1>
            <p className="text-gray-400 max-w-lg mx-auto">
              Tell us about yourself and your occasion. Our AI will craft a personalized outfit recommendation just for you.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-8 mb-8">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Gender</label>
                  <div className="flex gap-2">
                    {['male', 'female', 'non-binary'].map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setForm({ ...form, gender: g })}
                        className={`flex-1 py-2.5 text-sm rounded-xl capitalize transition-all ${
                          form.gender === g
                            ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                            : 'bg-white/5 text-gray-400 border border-white/5 hover:bg-white/10'
                        }`}
                      >
                        {g === 'non-binary' ? 'Non-Binary' : g}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Age</label>
                  <input
                    type="number"
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                    min="13"
                    max="100"
                    className="input-field"
                    placeholder="Your age"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Occasion</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['casual', 'formal', 'party', 'interview', 'date', 'college', 'office', 'wedding'].map((occ) => (
                      <button
                        key={occ}
                        type="button"
                        onClick={() => setForm({ ...form, occasion: occ })}
                        className={`py-2 text-xs rounded-lg capitalize transition-all ${
                          form.occasion === occ
                            ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                            : 'bg-white/5 text-gray-400 border border-white/5 hover:bg-white/10'
                        }`}
                      >
                        {occ}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Budget</label>
                  <div className="space-y-2">
                    {['budget', 'mid-range', 'premium', 'luxury'].map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setForm({ ...form, budget: b })}
                        className={`w-full py-2 text-sm rounded-lg capitalize text-left px-4 transition-all ${
                          form.budget === b
                            ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                            : 'bg-white/5 text-gray-400 border border-white/5 hover:bg-white/10'
                        }`}
                      >
                        {b === 'budget' ? 'Budget-Friendly (Under ₹1000)' :
                         b === 'mid-range' ? 'Mid-Range (₹1000 - ₹5000)' :
                         b === 'premium' ? 'Premium (₹5000 - ₹15000)' :
                         'Luxury (₹15000+)'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-sm text-gray-400 mb-2 block">Preferred Style (Optional)</label>
                  <input
                    value={form.preferredStyle}
                    onChange={(e) => setForm({ ...form, preferredStyle: e.target.value })}
                    className="input-field"
                    placeholder="e.g., minimal, streetwear, classic, bohemian..."
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full mt-6 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Generating Your Style...
                  </>
                ) : (
                  <>
                    <HiOutlineLightningBolt className="w-5 h-5" />
                    Get My Style Recommendation
                  </>
                )}
              </button>
            </form>
          </motion.div>

          <AnimatePresence>
            {advice && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="glass-card p-6 sm:p-8"
              >
                <div className="flex items-center gap-2 mb-4">
                  <HiOutlineSparkles className="w-5 h-5 text-primary-400" />
                  <h2 className="text-xl font-display font-bold">Your Style Recommendation</h2>
                </div>
                <div className="prose prose-invert max-w-none">
                  {advice.split('\n').map((line, i) => (
                    <p key={i} className={`text-gray-300 leading-relaxed ${line.startsWith('**') ? 'font-semibold text-white mt-4' : ''} ${line === '' ? 'h-2' : ''}`}>
                      {line.replace(/\*\*/g, '')}
                    </p>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </MainLayout>
  );
}
