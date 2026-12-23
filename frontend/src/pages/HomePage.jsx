import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, Clock, Star, Mail, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { formatPrice } from '../utils/format';
import apiClient from '../services/api';
import { useThemeStore } from '../store/themeStore';

export default function HomePage() {
  const { isDark } = useThemeStore();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Hero slides
  const slides = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200&h=400&fit=crop',
      title: 'Fresh Fruits & Vegetables',
      subtitle: 'Get 30% off on organic produce',
      cta: 'Shop Fruits',
      link: '/category/fruits-vegetables'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1587110063919-55cc0abce60b?w=1200&h=400&fit=crop',
      title: 'Dairy & Eggs',
      subtitle: 'Fresh, high-quality dairy products',
      cta: 'Shop Dairy',
      link: '/category/dairy-eggs'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1584389929516-67d80f3d5a03?w=1200&h=400&fit=crop',
      title: 'Kitchen & Home',
      subtitle: 'Everything you need for your home',
      cta: 'Shop Now',
      link: '/category/kitchen-home'
    }
  ];

  // Auto-play carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Fetch categories and products from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [categoriesRes, productsRes] = await Promise.all([
          apiClient.get('/categories'),
          apiClient.get('/products?limit=50')
        ]);
        
        setCategories(categoriesRes.categories || []);
        setProducts(productsRes.products || []);
      } catch (error) {
        console.error('Error fetching data:', error);
        // Fallback: use empty arrays if API fails
        setCategories([]);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Get featured products by category
  const dealsOfTheDay = products.slice(0, 8);
  const bestSellers = products.filter(p => p.rating >= 4.7).slice(0, 8);
  const freshFruits = products.filter(p => p.category === 'fruits-vegetables').slice(0, 6);

  const scrollCarousel = (direction) => {
    const container = document.getElementById('carousel-container');
    if (container) {
      const scrollAmount = 300;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="space-y-12">
      {/* Hero Banner Carousel */}
      <section className="relative h-72 md:h-96 rounded-2xl overflow-hidden">
        <div className="relative w-full h-full">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30"></div>
              <div className="absolute inset-0 flex flex-col justify-center items-start p-8 md:p-12">
                <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-xl text-gray-100 mb-6">
                  {slide.subtitle}
                </p>
                <Link
                  to={slide.link}
                  className="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl font-semibold transition"
                >
                  <span>{slide.cta}</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition z-10"
        >
          <ChevronLeft className="w-6 h-6 text-gray-800" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition z-10"
        >
          <ChevronRight className="w-6 h-6 text-gray-800" />
        </button>

        {/* Carousel Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition ${
                index === currentSlide ? 'w-8 bg-white' : 'w-2 bg-gray-400'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-6 flex items-start space-x-4">
          <Truck className="w-10 h-10 text-primary-600 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Fast Delivery</h3>
            <p className="text-sm text-gray-600">Get groceries within 30 minutes</p>
          </div>
        </div>
        <div className="card p-6 flex items-start space-x-4">
          <Shield className="w-10 h-10 text-primary-600 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Fresh Quality</h3>
            <p className="text-sm text-gray-600">Directly from verified sources</p>
          </div>
        </div>
        <div className="card p-6 flex items-start space-x-4">
          <Star className="w-10 h-10 text-primary-600 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Best Prices</h3>
            <p className="text-sm text-gray-600">Guaranteed lowest prices online</p>
          </div>
        </div>
        <div className="card p-6 flex items-start space-x-4">
          <Clock className="w-10 h-10 text-primary-600 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Easy Returns</h3>
            <p className="text-sm text-gray-600">7-day return guarantee on all items</p>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section>
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.slug}`}
              className="card p-6 text-center hover:shadow-lg transition group"
            >
              <div className="text-5xl mb-3 group-hover:scale-110 transition transform">
                {category.icon}
              </div>
              <h3 className="font-semibold text-sm md:text-base text-gray-900 group-hover:text-primary-600 transition">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Deals of the Day */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Deals of the Day</h2>
            <p className="text-gray-600 text-sm">Limited time offers</p>
          </div>
          <Link
            to="/products"
            className="text-primary-600 hover:text-primary-700 font-semibold flex items-center space-x-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="relative">
          <div
            id="carousel-container"
            className="flex overflow-x-auto gap-4 pb-4 scroll-smooth"
            style={{ scrollBehavior: 'smooth' }}
          >
            {dealsOfTheDay.map((product) => (
              <div key={product.id} className="flex-shrink-0 w-48 sm:w-56">
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* Carousel Buttons */}
          <button
            onClick={() => scrollCarousel('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition z-10 hidden md:flex"
          >
            <ChevronLeft className="w-5 h-5 text-gray-800" />
          </button>
          <button
            onClick={() => scrollCarousel('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition z-10 hidden md:flex"
          >
            <ChevronRight className="w-5 h-5 text-gray-800" />
          </button>
        </div>
      </section>

      {/* Best Sellers */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold">Best Sellers</h2>
          <Link
            to="/products"
            className="text-primary-600 hover:text-primary-700 font-semibold flex items-center space-x-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Fresh Fruits & Vegetables Featured Section */}
      <section className="bg-gradient-to-r from-green-50 to-primary-50 rounded-2xl p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Fresh From Farm to Table
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              Get the freshest fruits and vegetables directly from local farmers. All items are hand-picked for quality and freshness.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                <span className="text-gray-700">Organic and pesticide-free</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                <span className="text-gray-700">Harvested fresh daily</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                <span className="text-gray-700">Direct from local farmers</span>
              </li>
            </ul>
            <Link
              to="/category/fruits-vegetables"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <span>Explore Fresh Produce</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {freshFruits.slice(0, 4).map((product) => (
              <div
                key={product.id}
                className="card p-4 text-center hover:shadow-lg transition"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-32 object-cover rounded-lg mb-3"
                />
                <h4 className="font-semibold text-sm text-gray-900 mb-1">
                  {product.name}
                </h4>
                <p className="text-primary-600 font-bold">
                  {formatPrice(product.price)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-primary-600 text-white rounded-2xl p-8 md:p-12">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get Special Offers & Updates
          </h2>
          <p className="text-primary-100 mb-8 text-lg">
            Subscribe to our newsletter and get exclusive deals delivered to your inbox
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert('Thank you for subscribing!');
            }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-500 text-gray-900"
            />
            <button
              type="submit"
              className="bg-accent-600 hover:bg-accent-700 text-white px-6 py-3 rounded-xl font-semibold transition flex items-center justify-center space-x-2"
            >
              <span>Subscribe</span>
              <Mail className="w-5 h-5" />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
