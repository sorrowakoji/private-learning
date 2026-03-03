'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">E</span>
            </div>
            <span className="font-bold text-lg text-foreground hidden sm:inline">EduLearn</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/courses" className="text-foreground/80 hover:text-foreground transition">
              Courses
            </Link>
            <Link href="/teachers" className="text-foreground/80 hover:text-foreground transition">
              Instructors
            </Link>
            <Link href="/forum" className="text-foreground/80 hover:text-foreground transition">
              Community
            </Link>
            <Link href="/about" className="text-foreground/80 hover:text-foreground transition">
              About
            </Link>
            <Link href="/pricing" className="text-foreground/80 hover:text-foreground transition">
              Pricing
            </Link>
            <Link href="/contact" className="text-foreground/80 hover:text-foreground transition">
              Contact
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <Link href="/dashboard" className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition">
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full" />
                  <span className="hidden sm:inline">{user.name}</span>
                </Link>
                <Button
                  variant="ghost"
                  onClick={logout}
                  className="hidden sm:inline-flex"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <>
                <Link href="/auth/login" className="hidden sm:block">
                  <Button variant="ghost">Login</Button>
                </Link>
                <Link href="/auth/signup" className="hidden sm:block">
                  <Button>Sign Up</Button>
                </Link>
              </>
            )}

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden"
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            <Link href="/courses" className="block px-2 py-2 text-foreground/80 hover:text-foreground">
              Courses
            </Link>
            <Link href="/teachers" className="block px-2 py-2 text-foreground/80 hover:text-foreground">
              Instructors
            </Link>
            <Link href="/forum" className="block px-2 py-2 text-foreground/80 hover:text-foreground">
              Community
            </Link>
            <Link href="/about" className="block px-2 py-2 text-foreground/80 hover:text-foreground">
              About
            </Link>
            <Link href="/pricing" className="block px-2 py-2 text-foreground/80 hover:text-foreground">
              Pricing
            </Link>
            <Link href="/contact" className="block px-2 py-2 text-foreground/80 hover:text-foreground">
              Contact
            </Link>
            {user ? (
              <Button
                variant="ghost"
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="w-full mt-2"
              >
                Logout
              </Button>
            ) : (
              <div className="flex gap-2 mt-4">
                <Link href="/auth/login" className="flex-1">
                  <Button variant="outline" className="w-full">
                    Login
                  </Button>
                </Link>
                <Link href="/auth/signup" className="flex-1">
                  <Button className="w-full">Sign Up</Button>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
