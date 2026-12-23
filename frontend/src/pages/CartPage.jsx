import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, Tag } from 'lucide-react';
import { useCartStore } from '../store/store';
import { useToastStore } from '../store/toastStore';
import { formatPrice } from '../utils/format';
import { DELIVERY_FEES } from '../constants/india';

const COUPON_CODES = {
  'FRESH10': { discount: 10, description: '10% off on fresh produce' },
  'WELCOME50': { discount: 50, description: '₹50 off on orders above ₹200' },
};

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore();
  const { addToast } = useToastStore();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const totalPrice = getTotalPrice();

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-6">
        <div className="text-6xl">🛒</div>
        <h1 className="text-3xl font-bold text-gray-900">Your cart is empty</h1>
        <p className="text-gray-600">Start adding some delicious groceries!</p>
        <Link to="/products" className="btn-primary flex items-center space-x-2">
          <ArrowLeft className="w-5 h-5" />
          <span>Continue Shopping</span>
        </Link>
      </div>
    );
  }

  const handleApplyCoupon = () => {
    const code = couponCode.toUpperCase();
    if (COUPON_CODES[code]) {
      setAppliedCoupon({ code, ...COUPON_CODES[code] });
      addToast(`Coupon ${code} applied!`, 'success');
      setCouponCode('');
    } else {
      addToast('Invalid coupon code', 'error');
    }
  };

  const calculateDiscount = () => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.code === 'FRESH10') {
      return Math.floor(totalPrice * 0.1);
    }
    if (appliedCoupon.code === 'WELCOME50') {
      return totalPrice >= 200 ? 50 : 0;
    }
    return 0;
  };

  const discountAmount = calculateDiscount();
  const deliveryFee = totalPrice - discountAmount >= DELIVERY_FEES.FREE_ABOVE ? 0 : DELIVERY_FEES.STANDARD_FEE;
  const taxAmount = (totalPrice - discountAmount) * 0.05;
  const finalTotal = totalPrice - discountAmount + deliveryFee + taxAmount;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Shopping Cart</h1>
        <p className="text-gray-600">{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="card p-4 md:p-6">
              <div className="flex gap-4 md:gap-6">
                {/* Product Image */}
                <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Info */}
                <div className="flex-grow">
                  <h3 className="font-semibold text-sm md:text-base mb-2">{item.name}</h3>
                  <p className="text-xs text-gray-500 mb-3">{item.unit}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary-600">
                      {formatPrice(item.price)}
                    </span>
                    
                    {/* Quantity Stepper */}
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-gray-100 transition"
                      >
                        <Minus className="w-4 h-4 text-gray-600" />
                      </button>
                      <span className="px-3 font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-gray-100 transition"
                      >
                        <Plus className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => {
                    removeItem(item.id);
                    addToast(`${item.name} removed from cart`, 'info');
                  }}
                  className="text-red-600 hover:text-red-700 self-start hover:bg-red-50 p-2 rounded-lg transition"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              {/* Item Total */}
              <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between items-center">
                <span className="text-sm text-gray-600">Item Total</span>
                <span className="text-lg font-bold text-gray-900">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            </div>
          ))}

          {/* Clear Cart Button */}
          <button
            onClick={() => {
              clearCart();
              addToast('Cart cleared', 'info');
            }}
            className="text-red-600 hover:text-red-700 font-medium text-sm"
          >
            Clear Cart
          </button>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 h-fit space-y-4 sticky top-20">
            <h2 className="text-xl font-bold">Order Summary</h2>

            {/* Free Delivery Progress */}
            <div className="bg-primary-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Free delivery at {formatPrice(DELIVERY_FEES.FREE_ABOVE)}</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min((totalPrice / DELIVERY_FEES.FREE_ABOVE) * 100, 100)}%` }}
                />
              </div>
              <p className="text-xs text-gray-600 mt-2">
                {totalPrice >= DELIVERY_FEES.FREE_ABOVE
                  ? '✓ Qualified for free delivery'
                  : `Add ${formatPrice(DELIVERY_FEES.FREE_ABOVE - totalPrice)} more`}
              </p>
            </div>

            {/* Coupon Code */}
            <div>
              <label className="block text-sm font-medium mb-2">Coupon Code</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 input-field text-sm"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="btn-secondary px-4 text-sm"
                >
                  Apply
                </button>
              </div>
              <div className="text-xs text-gray-600 mt-2 space-y-1">
                <p>Try: <span className="font-mono bg-gray-100 px-2 py-0.5 rounded">FRESH10</span> or <span className="font-mono bg-gray-100 px-2 py-0.5 rounded">WELCOME50</span></p>
              </div>
            </div>

            {/* Applied Coupon */}
            {appliedCoupon && (
              <div className="bg-green-50 border border-green-200 p-3 rounded-lg flex items-start space-x-2">
                <Tag className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-green-900">{appliedCoupon.code}</p>
                  <p className="text-xs text-green-800">{appliedCoupon.description}</p>
                </div>
              </div>
            )}

            {/* Summary Details */}
            <div className="space-y-3 py-4 border-t border-b border-gray-200">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-600 font-medium">
                  <span>Discount</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                {deliveryFee > 0 ? (
                  <span>{formatPrice(deliveryFee)}</span>
                ) : (
                  <span className="text-green-600 font-medium">Free</span>
                )}
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax & Other Charges</span>
                <span>{formatPrice(taxAmount)}</span>
              </div>
            </div>

            {/* Total */}
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-primary-600">{formatPrice(finalTotal)}</span>
            </div>

            {/* Checkout Button */}
            <Link to="/checkout" className="btn-primary w-full text-center py-3 font-semibold">
              Proceed to Checkout
            </Link>

            {/* Continue Shopping */}
            <Link
              to="/products"
              className="btn-secondary w-full text-center"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
