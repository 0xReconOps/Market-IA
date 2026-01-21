'use client';

import Link from 'next/link';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <ShoppingCart className="h-8 w-8 text-orange-600" />
            <span className="text-xl font-bold text-gray-900">DigiStore</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              href="/category/ebooks"
              className="text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              Ebooks
            </Link>
            <Link
              href="/category/logos"
              className="text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              Logos
            </Link>
            <Link
              href="/category/flyers"
              className="text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              Flyers
            </Link>
            <Link
              href="/category/mannequins"
              className="text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              Mannequins
            </Link>
          </nav>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="flex flex-col space-y-4 px-4 py-6">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              href="/category/ebooks"
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              Ebooks
            </Link>
            <Link
              href="/category/logos"
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              Logos
            </Link>
            <Link
              href="/category/flyers"
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              Flyers
            </Link>
            <Link
              href="/category/mannequins"
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              Mannequins
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
