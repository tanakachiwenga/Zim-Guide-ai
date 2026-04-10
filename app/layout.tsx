import type { Metadata } from 'next';
import { ReactNode } from 'react';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'ZimGuide AI - Intelligent Tourism Ecosystem',
  description: 'Transform your Zimbabwe travel experience with AI-powered cultural insights, seamless payments, and authentic local connections.',
  keywords: 'Zimbabwe tourism, AI travel guide, local experiences, cultural heritage',
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        <div className="min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
