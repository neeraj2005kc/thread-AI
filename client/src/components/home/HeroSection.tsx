'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { HiOutlineArrowRight, HiOutlineSparkles, HiOutlinePlay } from 'react-icons/hi';

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 mesh-bg" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/8 rounded-full blur-[120px]" />
      </div>

      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-1.5 mb-6">
                <HiOutlineSparkles className="w-4 h-4 text-primary-400" />
                <span className="text-xs font-medium text-primary-300">AI-Powered Fashion</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold leading-[1.1] mb-6"
            >
              Fashion That{' '}
              <span className="gradient-text">Understands</span>{' '}
              You
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-400 max-w-lg mb-8 leading-relaxed"
            >
              Discover your perfect style with AI-driven recommendations, smart search, and personalized fashion advice. Your wardrobe, reimagined.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link href="/product" className="btn-primary flex items-center gap-2 text-base">
                Shop Now <HiOutlineArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/ai-stylist" className="btn-secondary flex items-center gap-2 text-base">
                <HiOutlineSparkles className="w-4 h-4 text-primary-400" />
                Try AI Stylist
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-8 mt-12 pt-8 border-t border-white/5"
            >
              {[
                { value: '10K+', label: 'Products' },
                { value: '50K+', label: 'Happy Customers' },
                { value: '4.9', label: 'App Rating' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary-500/20 via-dark-900 to-accent-500/20 border border-white/5 overflow-hidden">
                <div className="absolute inset-0 flex flex-col items-center justify-center p-12">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-500/30 to-accent-500/30 flex items-center justify-center mb-6 animate-pulse_glow">
                    <HiOutlineSparkles className="w-16 h-16 text-primary-300" />
                  </div>
                  <p className="text-center text-lg font-display text-white/80 mb-2">
                    Your AI Fashion Assistant
                  </p>
                  <p className="text-center text-sm text-gray-500">
                    Powered by OpenAI & Gemini
                  </p>

                  <div className="mt-8 w-full space-y-3">
                    {['Smart Styling', 'Natural Language Search', 'Personal Picks'].map((feature, i) => (
                      <motion.div
                        key={feature}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + i * 0.15 }}
                        className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary-400" />
                        <span className="text-sm text-gray-300">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-500/10 rounded-2xl blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent-500/10 rounded-2xl blur-xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
