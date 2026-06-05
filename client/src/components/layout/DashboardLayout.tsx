'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import {
  HiOutlineHome,
  HiOutlineShoppingBag,
  HiOutlineHeart,
  HiOutlineCog,
  HiOutlineSparkles,
  HiOutlineClipboardList,
  HiOutlineUser,
  HiOutlineChartBar,
  HiOutlineCollection,
  HiOutlineUsers,
} from 'react-icons/hi';
import Navbar from '../layout/Navbar';

const userLinks = [
  { href: '/dashboard', label: 'Profile', icon: HiOutlineUser },
  { href: '/dashboard/orders', label: 'Orders', icon: HiOutlineClipboardList },
  { href: '/dashboard/wishlist', label: 'Wishlist', icon: HiOutlineHeart },
  { href: '/dashboard/recommendations', label: 'For You', icon: HiOutlineSparkles },
  { href: '/dashboard/settings', label: 'Settings', icon: HiOutlineCog },
];

const adminLinks = [
  { href: '/admin', label: 'Overview', icon: HiOutlineChartBar },
  { href: '/admin/products', label: 'Products', icon: HiOutlineCollection },
  { href: '/admin/orders', label: 'Orders', icon: HiOutlineShoppingBag },
  { href: '/admin/users', label: 'Users', icon: HiOutlineUsers },
  { href: '/admin/analytics', label: 'Analytics', icon: HiOutlineChartBar },
];

interface DashboardLayoutProps {
  children: ReactNode;
  type?: 'user' | 'admin';
}

export default function DashboardLayout({ children, type = 'user' }: DashboardLayoutProps) {
  const pathname = usePathname();
  const links = type === 'admin' ? adminLinks : userLinks;

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />
      <div className="pt-16 sm:pt-20">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="lg:w-64 shrink-0">
              <div className="glass-card p-4 lg:sticky lg:top-28">
                <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
                  {links.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={cn(
                          'flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all',
                          isActive
                            ? 'bg-primary-500/10 text-primary-400'
                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                        )}
                      >
                        <link.icon className="w-5 h-5" />
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </aside>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 min-w-0"
            >
              {children}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
