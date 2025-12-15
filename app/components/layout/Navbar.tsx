'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { Menu, X, User, Home, Search, Bell, MessageSquare } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { data: session } = useSession();

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Home className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">
              Makutano<span className="text-secondary">.estate</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/properties" className="hover:text-primary transition">
              Properties
            </Link>
            <Link href="/agents" className="hover:text-primary transition">
              Agents
            </Link>
            <Link href="/about" className="hover:text-primary transition">
              About
            </Link>
            <Link href="/contact" className="hover:text-primary transition">
              Contact
            </Link>
            
            {session ? (
              <div className="flex items-center space-x-4">
                <button className="relative">
                  <Bell className="h-6 w-6" />
                  <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    3
                  </span>
                </button>
                <Link href="/dashboard">
                  <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-full">
                    <User className="h-5 w-5" />
                    <span>{session.user?.name}</span>
                  </div>
                </Link>
                <button
                  onClick={() => signOut()}
                  className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  href="/auth/login"
                  className="hover:text-primary transition"
                >
                  Login
                </Link>
                <Link
                  href="/auth/register"
                  className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark transition"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link href="/properties" className="hover:text-primary transition">
                Properties
              </Link>
              <Link href="/agents" className="hover:text-primary transition">
                Agents
              </Link>
              <Link href="/about" className="hover:text-primary transition">
                About
              </Link>
              <Link href="/contact" className="hover:text-primary transition">
                Contact
              </Link>
              
              {session ? (
                <>
                  <Link href="/dashboard" className="hover:text-primary transition">
                    Dashboard
                  </Link>
                  <button
                    onClick={() => signOut()}
                    className="text-left hover:text-primary transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/auth/login" className="hover:text-primary transition">
                    Login
                  </Link>
                  <Link
                    href="/auth/register"
                    className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark transition text-center"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}