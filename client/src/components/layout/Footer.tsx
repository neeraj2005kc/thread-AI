'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { HiOutlineSparkles, HiOutlineMail } from 'react-icons/hi';
import { FaInstagram, FaTwitter, FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  const footerLinks = {
    Shop: [
      { label: 'All Products', href: '/product' },
      { label: 'T-Shirts', href: '/product?category=t-shirts' },
      { label: 'Jeans', href: '/product?category=jeans' },
      { label: 'Jackets', href: '/product?category=jackets' },
      { label: 'Sneakers', href: '/product?category=sneakers' },
    ],
    'AI Features': [
      { label: 'AI Stylist', href: '/ai-stylist' },
      { label: 'Smart Search', href: '/product' },
      { label: 'Chat Assistant', href: '/chatbot' },
      { label: 'Recommendations', href: '/dashboard/recommendations' },
    ],
    Account: [
      { label: 'My Profile', href: '/dashboard' },
      { label: 'Orders', href: '/dashboard/orders' },
      { label: 'Wishlist', href: '/dashboard/wishlist' },
      { label: 'Settings', href: '/dashboard/settings' },
    ],
    Company: [
      { label: 'About Us', href: '#' },
      { label: 'Contact', href: '#' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
    ],
  };

  return (
    <footer className="border-t border-white/5 bg-dark-950">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-padding !py-12 sm:!py-16">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">T</span>
                </div>
                <span className="text-xl font-bold tracking-tight">
                  Thread<span className="gradient-text">Verse</span>
                </span>
              </Link>
              <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                Fashion that understands you. AI-powered styling for the modern wardrobe.
              </p>
              <div className="flex items-center gap-3">
                {[FaInstagram, FaTwitter, FaGithub, FaLinkedin].map((Icon, i) => (
                  <a key={i} href="#" className="p-2 text-gray-500 hover:text-primary-400 hover:bg-white/5 rounded-lg transition-all">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-sm font-semibold text-white mb-4">{title}</h4>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-gray-400 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-white/5">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-gray-500">
                &copy; {new Date().getFullYear()} ThreadVerse AI. All rights reserved.
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <HiOutlineSparkles className="w-4 h-4 text-primary-400" />
                <span>Powered by AI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
