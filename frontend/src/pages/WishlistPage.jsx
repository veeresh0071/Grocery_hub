import { Link } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';
import { useWishlistStore, useCartStore } from '../store/store';
import { useToastStore } from '../store/toastStore';
import { formatPrice } from '../utils/format';

export default function WishlistPage() {
  const { items } = useWishlistStore();
  const { addItem } = useCartStore();
  const { addToast } = useToastStore();

  const handleMoveToCart = (product) => {
    addItem(product, 1);
    addToast(`${product.name} added to cart`, 'success');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-6">
        <Heart className="w-16 h-16 text-gray-300" />
        <h1 className="text-3xl font-bold text-gray-900">Your Wishlist is Empty</h1>
        <p className="text-gray-600">Save your favorite items for later</p>
        <Link to="/products" className="btn-primary">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">My Wishlist</h1>
        <p className="text-gray-600">{items.length} item{items.length !== 1 ? 's' : ''} saved</p>
      </div>

      {/* Wishlist Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((product) => (
          <div key={product.id} className="card overflow-hidden flex flex-col h-full group">
            {/* Image */}
            <div className="relative overflow-hidden h-40 sm:h-48 bg-gray-100">
              <Link to={`/product/${product.id}`}>
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </Link>
            </div>

            {/* Content */}
            <div className="p-4 flex-grow flex flex-col">
              {/* Brand */}
              <p className="text-xs text-gray-500 font-medium mb-1 uppercase">
                {product.brand}
              </p>

              {/* Name */}
              <Link to={`/product/${product.id}`}>
                <h3 className="font-semibold text-sm md:text-base mb-2 hover:text-primary-600 transition line-clamp-2">
                  {product.name}
                </h3>
              </Link>

              {/* Price */}
              <div className="flex items-baseline space-x-2 mb-4">
                <span className="text-lg font-bold text-primary-600">{formatPrice(product.price)}</span>
                <span className="text-sm text-gray-500 line-through">{formatPrice(product.mrp)}</span>
              </div>

              {/* Unit */}
              <p className="text-xs text-gray-500 mb-4">{product.unit}</p>

              {/* Action Buttons */}
              <div className="space-y-2 mt-auto">
                <button
                  onClick={() => handleMoveToCart(product)}
                  className="btn-primary w-full flex items-center justify-center space-x-2 py-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span className="text-sm">Move to Cart</span>
                </button>
                <Link
                  to={`/product/${product.id}`}
                  className="btn-secondary w-full text-center py-2 text-sm"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
