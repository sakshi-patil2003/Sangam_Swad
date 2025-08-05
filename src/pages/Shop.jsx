import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { FiSearch, FiFilter, FiX, FiStar, FiShoppingBag, FiChevronDown } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion'; // Make sure this line exists

// Sample product data
const allProducts = [
  {
    id: 1,
    name: "Ragi Papad",
    category: "papads",
    price: 120,
    weight: "200g",
    image: "/products/ragi-papad.jpg",
    description: "Healthy and crispy ragi papads made with traditional recipe",
    isBestSeller: true
  },
  {
    id: 2,
    name: "Masala Papad",
    category: "papads",
    price: 110,
    weight: "200g",
    image: "/products/masala-papad.jpg",
    description: "Spicy and flavorful masala papads with authentic spices",
    isNew: true
  },
  {
    id: 3,
    name: "Sabudana Papad",
    category: "papads",
    price: 130,
    weight: "200g",
    image: "/products/sabudana-papad.jpg",
    description: "Light and crunchy sabudana papads perfect for fasting",
    isBestSeller: true
  },
  {
    id: 4,
    name: "Rice Chakli",
    category: "chaklis",
    price: 150,
    weight: "250g",
    image: "/products/rice-chakli.jpg",
    description: "Traditional rice flour chaklis with perfect crispness"
  },
  {
    id: 5,
    name: "Mixed Chakli",
    category: "chaklis",
    price: 160,
    weight: "250g",
    image: "/products/mixed-chakli.jpg",
    description: "Flavorful mix of different chakli varieties"
  },
  {
    id: 6,
    name: "Kurdai",
    category: "kurdai",
    price: 140,
    weight: "200g",
    image: "/products/kurdai.jpg",
    description: "Crunchy kurdai made with authentic Maharashtrian recipe"
  },
  {
    id: 7,
    name: "Spicy Chiwda",
    category: "snacks",
    price: 100,
    weight: "150g",
    image: "/products/chiwda.jpg",
    description: "Traditional Maharashtrian spicy chiwda mix"
  },
  {
    id: 8,
    name: "Sweet Shakkarpara",
    category: "snacks",
    price: 90,
    weight: "150g",
    image: "/products/shakkarpara.jpg",
    description: "Sweet and crispy shakkarpara for tea time"
  }
];

const Shop = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: 'all',
    priceMin: 0,
    priceMax: 200,
    sortBy: 'featured'
  });
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = ['all', ...new Set(allProducts.map(p => p.category))];
  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' }
  ];

  const filteredProducts = allProducts
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filters.category === 'all' || product.category === filters.category;
      const matchesPrice = product.price >= filters.priceMin && product.price <= filters.priceMax;
      return matchesSearch && matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      switch(filters.sortBy) {
        case 'price-asc': return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'rating': return (b.rating || 0) - (a.rating || 0);
        default: return a.id - b.id; // Default sorting
      }
    });

  return (
    <div className="min-h-screen bg-amber-50">
      <Navbar />
      
      {/* Floating cart button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`fixed right-6 bottom-6 z-30 bg-amber-600 text-white p-4 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${isScrolled ? 'w-16 h-16' : 'w-20 h-20'}`}
      >
        <FiShoppingBag className="text-xl" />
        {isScrolled && (
          <span className="absolute -top-1 -right-1 bg-amber-800 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
            3
          </span>
        )}
      </motion.button>

      <main>
        {/* Hero Section with Parallax Effect */}
        <div className="relative h-96 overflow-hidden">
          <div 
            className="absolute inset-0 bg-[url('/shop-banner.jpg')] bg-cover bg-center filter brightness-90"
            style={{ backgroundAttachment: 'fixed' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-amber-900/30 to-amber-900/10" />
          <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl font-serif font-bold text-white mb-4 drop-shadow-lg"
            >
              Ramseva Shop
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-amber-100 max-w-2xl mx-auto drop-shadow-md"
            >
              Generations of tradition in every bite
            </motion.p>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 -mt-16 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-12"
          >
            {/* Search and Filter Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="relative flex-grow max-w-2xl">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiSearch className="text-amber-500 text-xl" />
                </div>
                <input
                  type="text"
                  placeholder="Search our traditional snacks..."
                  className="block w-full pl-12 pr-4 py-3 border border-amber-200 rounded-lg leading-5 bg-white placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-amber-800 transition-all duration-200"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden flex items-center space-x-2 px-4 py-2.5 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-lg transition-colors duration-200"
                >
                  <FiFilter className="text-lg" />
                  <span>Filters</span>
                </button>
                
                <div className="relative">
                  <select
                    className="appearance-none block w-full pl-4 pr-10 py-2.5 border border-amber-200 rounded-lg leading-5 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-amber-800 transition-all duration-200 cursor-pointer"
                    value={filters.sortBy}
                    onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <FiChevronDown className="text-amber-500" />
                  </div>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            {(filters.category !== 'all' || filters.priceMax < 200) && (
              <div className="mt-4 flex flex-wrap gap-2">
                {filters.category !== 'all' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center bg-amber-100 text-amber-800 px-3 py-1.5 rounded-full text-sm"
                  >
                    <span className="capitalize">{filters.category}</span>
                    <button 
                      onClick={() => setFilters({...filters, category: 'all'})}
                      className="ml-2 text-amber-600 hover:text-amber-800"
                    >
                      <FiX size={16} />
                    </button>
                  </motion.div>
                )}
                {filters.priceMax < 200 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center bg-amber-100 text-amber-800 px-3 py-1.5 rounded-full text-sm"
                  >
                    <span>Under ₹{filters.priceMax}</span>
                    <button 
                      onClick={() => setFilters({...filters, priceMax: 200})}
                      className="ml-2 text-amber-600 hover:text-amber-800"
                    >
                      <FiX size={16} />
                    </button>
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>

          <div className="lg:grid lg:grid-cols-4 lg:gap-8">
            {/* Sidebar - Desktop */}
            <div className="hidden lg:block">
              <div className="sticky top-6 space-y-8">
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-lg font-serif font-medium text-amber-900 mb-4 pb-2 border-b border-amber-100">Categories</h3>
                  <div className="space-y-3">
                    {categories.map((category) => (
                      <div key={category} className="flex items-center">
                        <button
                          onClick={() => setFilters({...filters, category})}
                          className={`w-full text-left px-3 py-2 rounded-md transition-colors duration-200 ${filters.category === category ? 'bg-amber-100 text-amber-800 font-medium' : 'text-gray-700 hover:bg-amber-50'}`}
                        >
                          <span className="capitalize">{category}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-lg font-serif font-medium text-amber-900 mb-4 pb-2 border-b border-amber-100">Price Range</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm text-amber-700">
                      <span>₹{filters.priceMin}</span>
                      <span>₹{filters.priceMax}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="200"
                      value={filters.priceMax}
                      onChange={(e) => setFilters({...filters, priceMax: e.target.value})}
                      className="w-full h-1.5 bg-amber-200 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-amber-600"
                    />
                    <div className="flex justify-between text-xs text-amber-600">
                      <span>Min</span>
                      <span>Max</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-lg font-serif font-medium text-amber-900 mb-4 pb-2 border-b border-amber-100">Customer Favorites</h3>
                  <div className="space-y-4">
                    {allProducts
                      .filter(p => p.rating >= 4.5)
                      .slice(0, 3)
                      .map(product => (
                        <div key={product.id} className="flex items-center space-x-3 group cursor-pointer">
                          <div className="w-16 h-16 rounded-lg overflow-hidden border border-amber-100">
                            <img 
                              src={product.image} 
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-amber-900 group-hover:text-amber-700 transition-colors">{product.name}</h4>
                            <div className="flex items-center mt-1">
                              {[...Array(5)].map((_, i) => (
                                <FiStar 
                                  key={i} 
                                  className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-amber-200'}`}
                                />
                              ))}
                              <span className="text-xs text-amber-600 ml-1">({product.reviewCount})</span>
                            </div>
                            <p className="text-sm font-medium text-amber-800 mt-1">₹{product.price}</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              {filteredProducts.length > 0 ? (
                <motion.div 
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  <AnimatePresence>
                    {filteredProducts.map((product) => (
                      <motion.div
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white rounded-xl shadow-md p-12 text-center"
                >
                  <div className="max-w-md mx-auto">
                    <div className="w-24 h-24 mx-auto bg-amber-100 rounded-full flex items-center justify-center mb-6">
                      <FiSearch className="text-amber-500 text-3xl" />
                    </div>
                    <h3 className="text-xl font-serif font-medium text-amber-900 mb-2">No products found</h3>
                    <p className="text-amber-700 mb-6">
                      We couldn't find any products matching your criteria. Try adjusting your filters.
                    </p>
                    <button
                      onClick={() => {
                        setSearchTerm('');
                        setFilters({
                          category: 'all',
                          priceMin: 0,
                          priceMax: 200,
                          sortBy: 'featured'
                        });
                      }}
                      className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors duration-200"
                    >
                      Reset Filters
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Filters */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
              onClick={() => setMobileFiltersOpen(false)}
            />
            
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30 }}
              className="fixed inset-y-0 right-0 max-w-xs w-full bg-white z-50 shadow-xl overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-serif font-medium text-amber-900">Filters</h2>
                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    className="p-1 rounded-md hover:bg-amber-50 text-gray-500 hover:text-amber-700"
                  >
                    <FiX className="h-6 w-6" />
                  </button>
                </div>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-lg font-medium text-amber-900 mb-4 pb-2 border-b border-amber-100">Categories</h3>
                    <div className="space-y-3">
                      {categories.map((category) => (
                        <div key={category} className="flex items-center">
                          <button
                            onClick={() => setFilters({...filters, category})}
                            className={`w-full text-left px-3 py-2 rounded-md transition-colors duration-200 ${filters.category === category ? 'bg-amber-100 text-amber-800 font-medium' : 'text-gray-700 hover:bg-amber-50'}`}
                          >
                            <span className="capitalize">{category}</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium text-amber-900 mb-4 pb-2 border-b border-amber-100">Price Range</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm text-amber-700">
                        <span>₹{filters.priceMin}</span>
                        <span>₹{filters.priceMax}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="200"
                        value={filters.priceMax}
                        onChange={(e) => setFilters({...filters, priceMax: e.target.value})}
                        className="w-full h-1.5 bg-amber-200 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-amber-600"
                      />
                      <div className="flex justify-between text-xs text-amber-600">
                        <span>Min</span>
                        <span>Max</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium transition-colors duration-200"
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default Shop;
