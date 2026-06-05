'use client';

import { motion } from 'framer-motion';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

export default function LoadingSpinner({ size = 'md', text }: LoadingSpinnerProps) {
  const sizes = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' };

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12">
      <div className={`${sizes[size]} relative`}>
        <div className="absolute inset-0 rounded-full border-2 border-white/10" />
        <div className="absolute inset-0 rounded-full border-2 border-primary-500 border-t-transparent animate-spin" />
      </div>
      {text && <p className="text-sm text-gray-400">{text}</p>}
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-950">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-4"
      >
        <div className="w-16 h-16 relative">
          <div className="absolute inset-0 rounded-2xl border-2 border-white/10" />
          <div className="absolute inset-0 rounded-2xl border-2 border-primary-500 border-t-transparent animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-bold gradient-text">T</span>
          </div>
        </div>
        <p className="text-sm text-gray-400">Loading...</p>
      </motion.div>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="glass-card overflow-hidden animate-pulse">
      <div className="aspect-[3/4] bg-dark-800" />
      <div className="p-4 space-y-3">
        <div className="h-3 bg-dark-800 rounded w-1/3" />
        <div className="h-4 bg-dark-800 rounded w-3/4" />
        <div className="h-4 bg-dark-800 rounded w-1/4" />
      </div>
    </div>
  );
}
