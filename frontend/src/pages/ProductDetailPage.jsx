import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Minus, Plus, Truck, Shield, RotateCcw } from 'lucide-react';
import products from '../data/products.json';
import { useCartStore, useWishlistStore } from '../store/store';
import { useToastStore } from '../store/toastStore';
import ProductCard from '../components/ProductCard';
import { formatPrice } from '../utils/format';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');

  const product = products.find((p) => p.id === id);
  const { addItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const { addToast } = useToastStore();

  if (!product) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg mb-4">Product not found</p>
        <button onClick={() => navigate('/products')} className="btn-primary">
          Back to Products
        </button>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, quantity);
    addToast(`Added ${quantity} ${product.name} to cart`, 'success');
    setQuantity(1);
  };

  const handleBuyNow = () => {
    addItem(product, quantity);
    addToast(`Added to cart. Proceeding to checkout...`, 'success');
    setTimeout(() => navigate('/checkout'), 1000);
  };

  const handleWishlist = () => {
    toggleItem(product);
    addToast(
      inWishlist ? 'Removed from wishlist' : 'Added to wishlist',
      inWishlist ? 'info' : 'success'
    );
  };

  return (
    <div className="space-y-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-sm">
        <Link to="/" className="text-primary-600 hover:text-primary-700">
          Home
        </Link>
        <span className="text-gray-400">/</span>
        <Link to="/products" className="text-primary-600 hover:text-primary-700">
          Products
        </Link>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">{product.name}</span>
      </nav>

      {/* Product Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="bg-gray-100 rounded-xl overflow-hidden h-96 md:h-full flex items-center justify-center">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
            />
          </div>

          {/* Thumbnails */}
          <div className="flex gap-2">
            {product.images.map((image, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition ${
                  idx === selectedImage
                    ? 'border-primary-600'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <img
                  src={image}
                  alt={`View ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Brand & Title */}
          <div>
            <p className="text-sm text-gray-500 font-medium uppercase tracking-wide mb-2">
              {product.brand}
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.round(product.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-700 font-medium">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>
          </div>

          {/* Price Section */}
          <div className="bg-primary-50 p-6 rounded-xl space-y-3">
            <div className="flex items-baseline space-x-3">
              <span className="text-4xl font-bold text-primary-600">
                {formatPrice(product.price)}
              </span>
              <span className="text-2xl text-gray-400 line-through">
                {formatPrice(product.mrp)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">You save</p>
                <p className="text-2xl font-bold text-green-600">
                  {formatPrice(product.mrp - product.price)} ({discount}%)
                </p>
              </div>
              {product.inStock ? (
                <div className="flex items-center space-x-2 text-green-600 font-semibold">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <span>In Stock</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2 text-red-600 font-semibold">
                  <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                  <span>Out of Stock</span>
                </div>
              )}
            </div>
          </div>

          {/* Unit Selector */}
          <div>
            <label className="block text-sm font-medium mb-2">Unit: {product.unit}</label>
            <div className="text-gray-600 text-sm">
              Per {product.unit.split(' ').pop()}
            </div>
          </div>

          {/* Quantity Selector */}
          <div>
            <label className="block text-sm font-medium mb-3">Quantity</label>
            <div className="flex items-center border border-gray-300 rounded-xl w-fit">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-gray-100 transition"
              >
                <Minus className="w-4 h-4" />
              </button>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-16 text-center border-0 focus:outline-none font-medium"
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 hover:bg-gray-100 transition"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="btn-primary w-full flex items-center justify-center space-x-2 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Add to Cart</span>
            </button>
            <button
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="btn-accent w-full py-3 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              Buy Now
            </button>
            <button
              onClick={handleWishlist}
              className={`w-full py-3 rounded-xl font-semibold border transition ${
                inWishlist
                  ? 'bg-accent-100 border-accent-600 text-accent-600'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
                <span>{inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}</span>
              </div>
            </button>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-t border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <Truck className="w-6 h-6 text-primary-600 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-semibold text-gray-900">Free Delivery</p>
                <p className="text-gray-600">On orders above ₹500</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Shield className="w-6 h-6 text-primary-600 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-semibold text-gray-900">Quality Check</p>
                <p className="text-gray-600">From verified sources</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <RotateCcw className="w-6 h-6 text-primary-600 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-semibold text-gray-900">Easy Returns</p>
                <p className="text-gray-600">7-day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="space-y-6">
        <div className="flex border-b border-gray-200">
          {['description', 'details', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-semibold border-b-2 transition capitalize ${
                activeTab === tab
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'description' && (
          <div className="text-gray-700 space-y-3 leading-relaxed">
            <p>{product.description}</p>
            <ul className="list-disc list-inside space-y-2">
              {product.tags.map((tag, idx) => (
                <li key={idx} className="capitalize">{tag}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'details' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Brand</p>
                <p className="font-semibold">{product.brand}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Unit</p>
                <p className="font-semibold">{product.unit}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Category</p>
                <p className="font-semibold capitalize">{product.category.replace('-', ' ')}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Stock</p>
                <p className="font-semibold">{product.inStock ? 'In Stock' : 'Out of Stock'}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="text-center py-12">
            <p className="text-gray-600">Customer reviews coming soon</p>
          </div>
        )}
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <h3 className="text-2xl font-bold mb-6">Related Products</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
