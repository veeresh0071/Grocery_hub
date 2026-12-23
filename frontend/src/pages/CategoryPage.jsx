import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Filter } from 'lucide-react';
import products from '../data/products.json';
import categories from '../data/categories.json';
import ProductCard from '../components/ProductCard';

const ITEMS_PER_PAGE = 12;

export default function CategoryPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState('relevance');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [displayCount, setDisplayCount] = useState(ITEMS_PER_PAGE);
  const [showFilters, setShowFilters] = useState(false);

  const category = categories.find((cat) => cat.slug === slug);
  const categoryProducts = useMemo(() => {
    let result = products.filter((product) => product.category === slug);

    // Filter by price
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sort
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'discount') {
      result.sort((a, b) => {
        const discountA = ((b.mrp - b.price) / b.mrp) * 100;
        const discountB = ((a.mrp - a.price) / a.mrp) * 100;
        return discountA - discountB;
      });
    }

    return result;
  }, [slug, sortBy, priceRange]);

  const displayedProducts = categoryProducts.slice(0, displayCount);

  if (!category) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg mb-4">Category not found</p>
        <button onClick={() => navigate('/')} className="btn-primary">
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back</span>
      </button>

      {/* Category Header */}
      <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-2xl p-8">
        <div className="flex items-center space-x-4">
          <span className="text-6xl">{category.icon}</span>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              {category.name}
            </h1>
            <p className="text-gray-700 mt-2">{category.description}</p>
            <p className="text-sm font-medium text-primary-600 mt-3">
              {categoryProducts.length} products available
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar - Filters */}
        <div className={`${showFilters ? 'block' : 'hidden'} md:block lg:col-span-1`}>
          <div className="bg-white rounded-xl p-6 space-y-6 h-fit sticky top-20">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowFilters(false)}
              className="md:hidden btn-secondary w-full"
            >
              Close Filters
            </button>

            {/* Price Filter */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Price Range</h3>
              <div className="space-y-3">
                <input
                  type="range"
                  min="0"
                  max="5000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>₹{priceRange[0]}</span>
                  <span>₹{priceRange[1]}</span>
                </div>
              </div>
            </div>

            {/* Reset Button */}
            {priceRange[1] < 5000 && (
              <button
                onClick={() => setPriceRange([0, 5000])}
                className="w-full text-sm text-primary-600 hover:text-primary-700 font-medium border border-primary-200 py-2 rounded-lg transition"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Products Grid */}
        <div className="lg:col-span-3">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden btn-secondary flex items-center justify-center space-x-2 w-full mb-6"
          >
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </button>

          {/* Sort Dropdown */}
          <div className="mb-6 flex justify-between items-center">
            <div className="text-sm text-gray-600">
              {displayedProducts.length} of {categoryProducts.length} products
            </div>
            <div className="relative w-48">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full input-field appearance-none pr-10"
              >
                <option value="relevance">Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="discount">Highest Discount</option>
              </select>
              <ChevronDown className="absolute right-3 top-3 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Products Grid */}
          {categoryProducts.length > 0 ? (
            <div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {displayedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Load More */}
              {displayCount < categoryProducts.length && (
                <div className="mt-8 flex justify-center">
                  <button
                    onClick={() => setDisplayCount(prev => prev + ITEMS_PER_PAGE)}
                    className="btn-secondary px-8 py-3"
                  >
                    Load More ({categoryProducts.length - displayCount} remaining)
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No products found in this category</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
