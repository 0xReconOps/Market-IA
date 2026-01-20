import Link from 'next/link';
import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
                <span className="text-white font-bold text-xl">D</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                DigiStore
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Votre marketplace de produits digitaux de qualité professionnelle.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 hover:text-orange-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-orange-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-orange-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Catégories</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/category/ebooks" className="text-sm text-gray-600 hover:text-orange-600 transition-colors">
                  Ebooks
                </Link>
              </li>
              <li>
                <Link href="/category/logos" className="text-sm text-gray-600 hover:text-orange-600 transition-colors">
                  Logos
                </Link>
              </li>
              <li>
                <Link href="/category/flyers" className="text-sm text-gray-600 hover:text-orange-600 transition-colors">
                  Flyers
                </Link>
              </li>
              <li>
                <Link href="/category/mannequins" className="text-sm text-gray-600 hover:text-orange-600 transition-colors">
                  Mannequins
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-gray-600 hover:text-orange-600 transition-colors">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-gray-600 hover:text-orange-600 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-sm text-gray-600 hover:text-orange-600 transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Paiements acceptés</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>💳 PayPal</li>
              <li>₿ Crypto (BTC, ETH, USDT)</li>
              <li>📱 MTN Mobile Money</li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} DigiStore. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
