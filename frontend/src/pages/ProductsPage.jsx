import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, X, Filter } from 'lucide-react';
import products from '../data/products.json';
import categories from '../data/categories.json';
import ProductCard from '../components/ProductCard';

const ITEMS_PER_PAGE = 12;

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || null);
  const [sortBy, setSortBy] = useState('relevance');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedRating, setSelectedRating] = useState(null);
  const [selectedDiscount, setSelectedDiscount] = useState(null);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [displayCount, setDisplayCount] = useState(ITEMS_PER_PAGE);
  const [showFilters, setShowFilters] = useState(false);
  const searchQuery = searchParams.get('q') || '';

  // Get all unique brands
  const brands = [...new Set(products.map(p => p.brand))].sort();

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = products;

    // Search filter
    if (searchQuery) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Price filter
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Brand filter
    if (selectedBrands.length > 0) {
      result = result.filter(p => selectedBrands.includes(p.brand));
    }

    // Rating filter
    if (selectedRating) {
      result = result.filter(p => p.rating >= selectedRating);
    }

    // Discount filter
    if (selectedDiscount) {
      result = result.filter(p => {
        const discount = Math.round(((p.mrp - p.price) / p.mrp) * 100);
        if (selectedDiscount === '10-25') return discount >= 10 && discount < 25;
        if (selectedDiscount === '25-50') return discount >= 25 && discount < 50;
        if (selectedDiscount === '50+') return discount >= 50;
        return true;
      });
    }

    // Stock filter
    if (inStockOnly) {
      result = result.filter(p => p.inStock);
    }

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
  }, [searchQuery, selectedCategory, priceRange, selectedBrands, selectedRating, selectedDiscount, inStockOnly, sortBy]);

  const displayedProducts = filteredProducts.slice(0, displayCount);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category === selectedCategory ? null : category);
  };

  const toggleBrand = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const handleResetFilters = () => {
    setSelectedCategory(null);
    setPriceRange([0, 5000]);
    setSelectedBrands([]);
    setSelectedRating(null);
    setSelectedDiscount(null);
    setInStockOnly(false);
    setSortBy('relevance');
  };

  const hasActiveFilters = selectedCategory || priceRange[0] > 0 || priceRange[1] < 5000 || selectedBrands.length > 0 || selectedRating || selectedDiscount || inStockOnly;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            {searchQuery ? `Search Results: "${searchQuery}"` : 'All Products'}
          </h1>
          <p className="text-gray-600 mt-1">
            Showing {displayedProducts.length} of {filteredProducts.length} products
          </p>
        </div>

        {/* Mobile Filter Button */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="md:hidden btn-secondary flex items-center justify-center space-x-2 w-full"
        >
          <Filter className="w-5 h-5" />
          <span>Filters</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar - Filters */}
        <div className={`${showFilters ? 'block' : 'hidden'} md:block lg:col-span-1`}>
          <div className="bg-white rounded-xl p-6 space-y-6 h-fit sticky top-20">
            {/* Reset Filters */}
            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="w-full text-sm text-primary-600 hover:text-primary-700 font-medium border border-primary-200 py-2 rounded-lg transition"
              >
                Reset Filters
              </button>
            )}

            {/* Category Filter */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center justify-between">
                Categories
              </h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <label key={category.id} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCategory === category.slug}
                      onChange={() => handleCategoryChange(category.slug)}
                      className="rounded"
                    />
                    <span className="text-sm text-gray-700">{category.name}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range Filter */}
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

            {/* Brand Filter */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Brands</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {brands.slice(0, 10).map((brand) => (
                  <label key={brand} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="rounded"
                    />
                    <span className="text-sm text-gray-700">{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Rating Filter */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Rating</h3>
              <div className="space-y-2">
                {[4, 3, 2].map((rating) => (
                  <label key={rating} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="rating"
                      value={rating}
                      checked={selectedRating === rating}
                      onChange={() => setSelectedRating(selectedRating === rating ? null : rating)}
                      className="rounded"
                    />
                    <span className="text-sm text-gray-700">
                      {rating}★ & above ({products.filter(p => p.rating >= rating).length})
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Discount Filter */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Discount</h3>
              <div className="space-y-2">
                {['10-25', '25-50', '50+'].map((discount) => {
                  const label = discount === '50+' ? '50% or more' : `${discount}%`;
                  return (
                    <label key={discount} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="discount"
                        value={discount}
                        checked={selectedDiscount === discount}
                        onChange={() => setSelectedDiscount(selectedDiscount === discount ? null : discount)}
                        className="rounded"
                      />
                      <span className="text-sm text-gray-700">{label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Stock Filter */}
            <div>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm font-medium text-gray-700">In Stock Only</span>
              </label>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="lg:col-span-3">
          {/* Sort Dropdown */}
          <div className="mb-6 flex justify-between items-center">
            <div className="text-sm text-gray-600">
              {filteredProducts.length} products found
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
          {filteredProducts.length > 0 ? (
            <div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {displayedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Load More */}
              {displayCount < filteredProducts.length && (
                <div className="mt-8 flex justify-center">
                  <button
                    onClick={() => setDisplayCount(prev => prev + ITEMS_PER_PAGE)}
                    className="btn-secondary px-8 py-3"
                  >
                    Load More ({filteredProducts.length - displayCount} remaining)
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg mb-4">No products found</p>
              <button
                onClick={handleResetFilters}
                className="btn-primary"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Close */}
      {showFilters && (
        <button
          onClick={() => setShowFilters(false)}
          className="md:hidden fixed inset-0 z-30"
          style={{ pointerEvents: 'none' }}
        />
      )}
    </div>
  );
}
