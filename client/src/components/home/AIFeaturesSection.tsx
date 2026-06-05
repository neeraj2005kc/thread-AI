'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { HiOutlineSparkles, HiOutlineChat, HiOutlineSearch, HiOutlineHeart } from 'react-icons/hi';

const features = [
  {
    icon: HiOutlineSparkles,
    title: 'AI Fashion Stylist',
    description: 'Get personalized outfit recommendations based on your style, occasion, and budget.',
    href: '/ai-stylist',
    gradient: 'from-primary-500/20 to-primary-900/20',
    iconColor: 'text-primary-400',
  },
  {
    icon: HiOutlineSearch,
    title: 'Smart Product Search',
    description: 'Search naturally — "black shirt under 1000" or "outfit for college" — AI understands.',
    href: '/product',
    gradient: 'from-blue-500/20 to-blue-900/20',
    iconColor: 'text-blue-400',
  },
  {
    icon: HiOutlineChat,
    title: 'Shopping Assistant',
    description: 'Chat with our AI assistant for fashion advice, sizing help, and product questions.',
    href: '/chatbot',
    gradient: 'from-emerald-500/20 to-emerald-900/20',
    iconColor: 'text-emerald-400',
  },
  {
    icon: HiOutlineHeart,
    title: 'Personal Picks',
    description: 'AI-curated recommendations based on your browsing history, wishlist, and preferences.',
    href: '/dashboard/recommendations',
    gradient: 'from-accent-500/20 to-accent-900/20',
    iconColor: 'text-accent-400',
  },
];

export default function AIFeaturesSection() {
  return (
    <section className="section-padding">
      <div className="container-custom mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-1.5 mb-4">
            <HiOutlineSparkles className="w-4 h-4 text-primary-400" />
            <span className="text-xs font-medium text-primary-300">Powered by AI</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
            Intelligence Meets <span className="gradient-text">Fashion</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Our AI doesn&apos;t just recommend products — it understands your style, anticipates your needs, and evolves with your preferences.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={feature.href} className="block group">
                <div className="glass-card p-6 card-hover h-full">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
