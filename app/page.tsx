'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';

export default function Home() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleNewsletterSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Handle newsletter signup
    setTimeout(() => {
      setIsLoading(false);
      setEmail('');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-[#109618]">ZimGuide AI</div>
          <div className="flex gap-4">
            <Link href="/auth/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/auth/register">
              <Button variant="primary">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Experience Zimbabwe Like Never Before
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          ZimGuide AI transforms your Zimbabwe travel experience with AI-powered cultural insights,
          seamless payments, and authentic local connections. Bridge the gap between Zimbabwe's
          physical beauty and its digital economy.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/auth/register">
            <Button size="lg" variant="primary">
              Start Your Journey
            </Button>
          </Link>
          <Link href="#features">
            <Button size="lg" variant="secondary">
              Learn More
            </Button>
          </Link>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">The Challenge</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Fragmented Experience',
                description:
                  'Tourists navigate disconnected platforms to discover authentic experiences in Zimbabwe',
              },
              {
                title: 'Payment Barriers',
                description:
                  'International visitors struggle with Zimbabwe payment systems, forcing risky cash transactions',
              },
              {
                title: 'Connectivity Gaps',
                description:
                  'Remote Safari zones and heritage sites lack digital infrastructure for modern travelers',
              },
            ].map((problem, i) => (
              <Card key={i}>
                <h3 className="text-xl font-bold mb-3">{problem.title}</h3>
                <p className="text-gray-600">{problem.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Our Solutions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              {
                icon: '🤖',
                title: 'Intelligent Historian',
                description:
                  'AI voice assistant provides deep cultural insights at UNESCO sites with real-time translation for Shona and Ndebele',
              },
              {
                icon: '📱',
                title: 'Zim-Ready Offline Mode',
                description:
                  'Predictive map caching and on-device AI ensure you navigate safely even in connectivity dead zones',
              },
              {
                icon: '💳',
                title: 'Financial Bridge',
                description:
                  'Digital wallet connecting international cards to local merchants, plus QR payments for informal vendors',
              },
              {
                icon: '👥',
                title: 'Group Purse',
                description:
                  'Seamless expense splitting for group travel with automatic settlement in multi-currency environments',
              },
              {
                icon: '🎯',
                title: 'Authentic Recommendations',
                description:
                  'AI-driven engine connecting you with local artisans, restaurants, and community-based tourism',
              },
              {
                icon: '📊',
                title: 'Sustainable Insights',
                description:
                  'Real-time data helps destination managers understand visitor behavior for sustainable heritage management',
              },
            ].map((feature, i) => (
              <Card key={i} hover>
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 px-6 bg-[#109618] text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '$10B', label: 'Tourism Goal by 2030' },
              { number: '80%', label: 'Informal Sector Inclusion' },
              { number: '95%', label: 'Gen Z Seek Local Experiences' },
              { number: '34%', label: 'Digital Transactions Growth' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <p className="text-green-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Ready to Transform Tourism?</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Join us in building an intelligent tourism ecosystem that empowers travelers and local
            creators alike.
          </p>
          <form onSubmit={handleNewsletterSignup} className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#109618]"
              required
            />
            <Button type="submit" loading={isLoading} size="lg">
              {isLoading ? 'Subscribing...' : 'Subscribe'}
            </Button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold mb-4">ZimGuide AI</h4>
            <p className="text-gray-400">Intelligent Tourism Ecosystem for Zimbabwe</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="#features" className="hover:text-white">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="#" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Blog
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="#" className="hover:text-white">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2026 ZimGuide AI. All rights reserved. Empowering Zimbabwe Tourism.</p>
        </div>
      </footer>
    </div>
  );
}
