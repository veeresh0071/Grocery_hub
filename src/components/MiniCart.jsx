import { useState, useEffect } from 'react';
import { X, ShoppingCart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store/store';
import { formatPrice } from '../utils/format';

export default function MiniCart() {
  const [isOpen, setIsOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const { items, getTotalPrice } = useCartStore();

  useEffect(() => {
    if (items.length > 0 && justAdded) {
      setIsOpen(true);
      const timer = setTimeout(() => {
        setIsOpen(false);
        setJustAdded(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [justAdded, items]);

  const totalPrice = getTotalPrice();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-lg flex flex-col animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h3 className="text-lg font-bold text-gray-900">Shopping Cart</h3>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 hover:bg-gray-100 rounded-lg transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.slice(0, 3).map((item) => (
            <div key={item.id} className="flex gap-3">
              <img
                src={item.images[0]}
                alt={item.name}
                className="w-16 h-16 object-cover rounded-lg"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {item.name}
                </p>
                <p className="text-xs text-gray-600 mb-1">
                  Qty: {item.quantity}
                </p>
                <p className="text-sm font-bold text-primary-600">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            </div>
          ))}

          {items.length > 3 && (
            <p className="text-xs text-gray-600 py-2">
              +{items.length - 3} more item{items.length - 3 > 1 ? 's' : ''}
            </p>
          )}
        </div>

        {/* Summary */}
        <div className="border-t border-gray-200 p-6 space-y-4">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span className="font-medium">{formatPrice(totalPrice)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Delivery</span>
            <span className="font-medium text-primary-600">Free</span>
          </div>

          {/* Action Buttons */}
          <Link
            to="/cart"
            onClick={() => setIsOpen(false)}
            className="btn-primary w-full text-center"
          >
            View Cart
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            className="btn-secondary w-full"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
