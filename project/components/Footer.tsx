import Link from 'next/link';
import { ShoppingCart, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <ShoppingCart className="h-8 w-8 text-orange-500" />
              <span className="text-xl font-bold text-white">DigiStore</span>
            </div>
            <p className="text-sm">
              Your trusted source for premium digital products. Instant
              delivery, lifetime access.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/category/ebooks"
                  className="hover:text-orange-500 transition-colors"
                >
                  Ebooks
                </Link>
              </li>
              <li>
                <Link
                  href="/category/logos"
                  className="hover:text-orange-500 transition-colors"
                >
                  Logos
                </Link>
              </li>
              <li>
                <Link
                  href="/category/flyers"
                  className="hover:text-orange-500 transition-colors"
                >
                  Flyers
                </Link>
              </li>
              <li>
                <Link
                  href="/category/mannequins"
                  className="hover:text-orange-500 transition-colors"
                >
                  Mannequins
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition-colors"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition-colors"
                >
                  Delivery Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition-colors"
                >
                  Refund Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <Mail className="h-5 w-5 text-orange-500 mt-0.5" />
                <span className="text-sm">support@digistore.com</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-orange-500 mt-0.5" />
                <span className="text-sm">
                  Digital marketplace serving customers worldwide
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} DigiStore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
