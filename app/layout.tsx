import type { Metadata } from 'next';

import './globals.css';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AuthProvider from './components/providers/AuthProvider';


export const metadata: Metadata = {
  title: 'Makutano - East Africa Real Estate Platform',
  description: 'Find, buy, rent, and sell properties in East Africa',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body >
        <AuthProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster position="top-right" />
        </AuthProvider>
      </body>
    </html>
  );
}