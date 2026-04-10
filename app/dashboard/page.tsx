'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load user from localStorage (in production, verify with backend)
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/auth/login';
      return;
    }

    // Simulate fetching user data
    setUser({
      name: 'John Doe',
      email: 'john@example.com',
      userType: 'TOURIST',
    });
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-600">ZimGuide AI</div>
          <div className="flex gap-4">
            <span className="text-gray-600">{user?.name}</span>
            <Button variant="ghost" size="sm" onClick={() => {
              localStorage.removeItem('token');
              window.location.href = '/';
            }}>
              Logout
            </Button>
          </div>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-8">Welcome to Your Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Quick Links */}
          {[
            {
              title: '🗺️ Plan Trip',
              description: 'Create and plan your Zimbabwe adventure',
              href: '#',
            },
            {
              title: '💳 Wallet',
              description: 'Manage your travel wallet and payments',
              href: '#',
            },
            {
              title: '🎯 Recommendations',
              description: 'Discover authentic local experiences',
              href: '#',
            },
            {
              title: '👥 Groups',
              description: 'Manage travel groups and expenses',
              href: '#',
            },
            {
              title: '🤖 AI Guide',
              description: 'Access your personal AI tour guide',
              href: '#',
            },
            {
              title: '📱 Offline Maps',
              description: 'Download maps for offline navigation',
              href: '#',
            },
          ].map((item, i) => (
            <Link href={item.href} key={i}>
              <Card hover className="h-full">
                <div className="text-3xl mb-3">{item.title.split(' ')[0]}</div>
                <h3 className="text-lg font-bold mb-2">{item.title.substring(2)}</h3>
                <p className="text-gray-600">{item.description}</p>
              </Card>
            </Link>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
          <Card>
            <p className="text-gray-600">Your recent activities and bookings will appear here</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
