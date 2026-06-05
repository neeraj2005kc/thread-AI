'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineChat, HiOutlinePaperAirplane, HiOutlineSparkles, HiOutlineX } from 'react-icons/hi';
import MainLayout from '@/components/layout/MainLayout';
import { useAuthStore } from '@/store/authStore';
import { generateSessionId } from '@/lib/utils';
import API from '@/lib/api';
import { ChatMessage } from '@/types';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function ChatbotPage() {
  const { isAuthenticated } = useAuthStore();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(generateSessionId());
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([{
      role: 'assistant',
      content: 'Hi! I\'m your ThreadVerse AI Shopping Assistant. I can help you with fashion advice, product recommendations, sizing guidance, and more. What can I help you with today?',
      timestamp: new Date().toISOString(),
    }]);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    if (!isAuthenticated) {
      toast.error('Please sign in to use the chat assistant');
      return;
    }

    const userMessage: ChatMessage = { role: 'user', content: input, timestamp: new Date().toISOString() };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const res = await API.post('/ai/chat', { message: input, sessionId });
      const assistantMessage: ChatMessage = { role: 'assistant', content: res.data.response, timestamp: new Date().toISOString() };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: 'I\'m sorry, I\'m having trouble connecting right now. Please try again in a moment.',
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickPrompts = [
    'What\'s trending right now?',
    'Suggest an outfit for a date',
    'What are the best shoes for casual wear?',
    'Help me find a gift',
  ];

  return (
    <MainLayout>
      <div className="section-padding !pt-6 !pb-0">
        <div className="container-custom mx-auto max-w-3xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <HiOutlineChat className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-display font-bold">Shopping Assistant</h1>
                <p className="text-xs text-gray-400">AI-powered fashion help</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-green-400">Online</span>
            </div>
          </div>

          <div className="glass-card flex flex-col" style={{ height: 'calc(100vh - 220px)', minHeight: '500px' }}>
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              <AnimatePresence>
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] sm:max-w-[75%] ${msg.role === 'user' ? 'order-2' : 'order-1'}`}>
                      {msg.role === 'assistant' && (
                        <div className="flex items-center gap-2 mb-1.5">
                          <div className="w-5 h-5 rounded-md bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                            <HiOutlineSparkles className="w-3 h-3 text-white" />
                          </div>
                          <span className="text-[10px] text-gray-500">ThreadVerse AI</span>
                        </div>
                      )}
                      <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-primary-500/20 text-primary-100 rounded-tr-md'
                          : 'bg-white/5 text-gray-300 rounded-tl-md'
                      }`}>
                        {msg.content}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {loading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-white/5 px-4 py-3 rounded-2xl rounded-tl-md">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {messages.length <= 1 && (
              <div className="px-4 sm:px-6 pb-3">
                <div className="flex flex-wrap gap-2">
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => { setInput(prompt); }}
                      className="text-xs bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 px-3 py-1.5 rounded-full transition-all"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t border-white/5 p-4 sm:p-6">
              {!isAuthenticated ? (
                <div className="text-center">
                  <p className="text-sm text-gray-400 mb-2">Sign in to chat with our AI assistant</p>
                  <Link href="/login" className="btn-primary text-sm">Sign In</Link>
                </div>
              ) : (
                <div className="flex gap-3">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about fashion, products, styling..."
                    className="input-field flex-1 !py-3"
                    disabled={loading}
                  />
                  <button
                    onClick={handleSend}
                    disabled={loading || !input.trim()}
                    className="btn-primary !px-4 disabled:opacity-50"
                  >
                    <HiOutlinePaperAirplane className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
