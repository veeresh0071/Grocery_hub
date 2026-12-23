import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 dark:text-gray-400 mt-16">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 py-12">
          {/* About */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="text-3xl">🛒</div>
              <h3 className="text-lg font-bold text-white dark:text-gray-100">GroceryHub</h3>
            </div>
            <p className="text-sm text-gray-400 dark:text-gray-500 mb-4">
              Your one-stop shop for fresh groceries and daily essentials delivered within 30 minutes.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>1-800-GROCERY</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>support@groceryhub.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Available in 50+ cities</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white dark:text-gray-100 font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  Cart
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  Orders
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white dark:text-gray-100 font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  Track Order
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white dark:text-gray-100 font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  Press
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  Partners
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white dark:text-gray-100 font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  Refund Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 dark:hover:text-primary-300 transition text-sm">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 dark:border-gray-700 py-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400 dark:text-gray-500">
            &copy; {currentYear} GroceryHub. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex space-x-6">
            <a
              href="#"
              className="text-gray-400 dark:text-gray-500 hover:text-primary-400 dark:hover:text-primary-300 transition"
              title="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-400 dark:text-gray-500 hover:text-primary-400 dark:hover:text-primary-300 transition"
              title="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-400 dark:text-gray-500 hover:text-primary-400 dark:hover:text-primary-300 transition"
              title="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-400 dark:text-gray-500 hover:text-primary-400 dark:hover:text-primary-300 transition"
              title="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Top Footer CTA */}
      <div className="bg-gray-800 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 py-4">
          <p className="text-sm text-gray-300 dark:text-gray-400">
            Download the GroceryHub app for exclusive mobile-only deals
          </p>
          <div className="flex space-x-3">
            <a
              href="#"
              className="px-4 py-2 bg-gray-700 dark:bg-gray-700 hover:bg-gray-600 dark:hover:bg-gray-600 rounded-lg text-sm font-medium transition"
            >
              App Store
            </a>
            <a
              href="#"
              className="px-4 py-2 bg-gray-700 dark:bg-gray-700 hover:bg-gray-600 dark:hover:bg-gray-600 rounded-lg text-sm font-medium transition"
            >
              Play Store
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
