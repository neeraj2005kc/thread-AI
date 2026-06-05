'use client';

import MainLayout from '@/components/layout/MainLayout';
import HeroSection from '@/components/home/HeroSection';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import TrendingProducts from '@/components/home/TrendingProducts';
import AIFeaturesSection from '@/components/home/AIFeaturesSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import NewsletterSection from '@/components/home/NewsletterSection';

export default function HomePage() {
  return (
    <MainLayout>
      <HeroSection />
      <FeaturedProducts />
      <AIFeaturesSection />
      <TrendingProducts />
      <TestimonialsSection />
      <NewsletterSection />
    </MainLayout>
  );
}
