import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Minus, Plus } from 'lucide-react';
import { useCartStore, useWishlistStore } from '../store/store';
import { formatPrice } from '../utils/format';

export default function ProductCard({ product }) {
  const { addItem, updateQuantity, items } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);
  
  const cartItem = items.find(item => item.id === product.id);
  const quantity = cartItem?.quantity || 0;

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  const handleAddToCart = () => {
    if (quantity === 0) {
      addItem(product, 1);
    }
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity > 0) {
      updateQuantity(product.id, newQuantity);
    }
  };

  return (
    <div className="card dark:bg-gray-800 overflow-hidden flex flex-col h-full hover:shadow-lg dark:hover:shadow-gray-700 transition-shadow duration-300">
      {/* Image Container */}
      <div className="relative overflow-hidden h-40 sm:h-48 bg-gray-100 dark:bg-gray-700">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
          />
        </Link>

        {/* Discount Badge */}
        {discount > 0 && (
          <div className="absolute top-2 right-2 bg-accent-600 text-white px-2 py-1 rounded-lg text-xs font-bold shadow-md">
            {discount}% OFF
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={() => toggleItem(product)}
          className="absolute top-2 left-2 p-2 bg-white dark:bg-gray-800 rounded-full shadow-md hover:shadow-lg transition duration-200"
        >
          <Heart
            className={`w-5 h-5 ${
              inWishlist ? 'fill-accent-600 text-accent-600' : 'text-gray-400 dark:text-gray-500'
            }`}
          />
        </button>

        {/* Stock Status Badge */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <span className="text-white font-bold text-sm bg-red-600 px-3 py-1 rounded-lg">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4 flex-grow flex flex-col">
        {/* Brand */}
        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mb-1 uppercase tracking-wide">
          {product.brand}
        </p>

        {/* Name */}
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-sm md:text-base mb-2 text-gray-900 dark:text-gray-100 hover:text-primary-600 dark:hover:text-primary-400 transition line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center space-x-1 mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.round(product.rating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-300 dark:text-gray-600'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600 dark:text-gray-400">({product.reviewCount})</span>
        </div>

        {/* Unit */}
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{product.unit}</p>

        {/* Price Section */}
        <div className="mb-3">
          <div className="flex items-baseline space-x-2">
            <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
              {formatPrice(product.price)}
            </span>
            {product.mrp !== product.price && (
              <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                {formatPrice(product.mrp)}
              </span>
            )}
          </div>
        </div>

        {/* Add to Cart Button / Quantity Stepper */}
        {quantity === 0 ? (
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="btn-primary w-full flex items-center justify-center space-x-2 mt-auto disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add</span>
          </button>
        ) : (
          <div className="flex items-center justify-between bg-primary-50 dark:bg-primary-900 rounded-xl p-2 mt-auto border border-primary-200 dark:border-primary-800">
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              className="p-1 hover:bg-primary-100 dark:hover:bg-primary-800 rounded transition"
            >
              <Minus className="w-4 h-4 text-primary-600 dark:text-primary-400" />
            </button>
            <span className="font-semibold text-primary-600 dark:text-primary-400 min-w-8 text-center">
              {quantity}
            </span>
            <button
              onClick={() => handleQuantityChange(quantity + 1)}
              className="p-1 hover:bg-primary-100 dark:hover:bg-primary-800 rounded transition"
            >
              <Plus className="w-4 h-4 text-primary-600 dark:text-primary-400" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
