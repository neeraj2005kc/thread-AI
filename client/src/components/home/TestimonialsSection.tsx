'use client';

import { motion } from 'framer-motion';
import { HiOutlineStar } from 'react-icons/hi';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Fashion Enthusiast',
    text: 'The AI Stylist recommended the perfect outfit for my interview. I got the job and compliments on my look! ThreadVerse genuinely understands personal style.',
    rating: 5,
  },
  {
    name: 'Arjun Patel',
    role: 'Software Engineer',
    text: 'As someone who struggles with fashion, the chatbot is a lifesaver. I just describe what I need and get spot-on recommendations. No more wardrobe confusion.',
    rating: 5,
  },
  {
    name: 'Sneha Reddy',
    role: 'Content Creator',
    text: 'The personalized picks are incredibly accurate. After a few weeks, it feels like the AI knows my taste better than I do. The trending section is always on point.',
    rating: 4,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="section-padding">
      <div className="container-custom mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
            Loved by <span className="gradient-text">Thousands</span>
          </h2>
          <p className="text-gray-400">See what our community says about ThreadVerse AI</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <HiOutlineStar
                    key={j}
                    className={`w-4 h-4 ${j < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-600'}`}
                  />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">&ldquo;{testimonial.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">{testimonial.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{testimonial.name}</p>
                  <p className="text-xs text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
