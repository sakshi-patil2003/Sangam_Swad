import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import {
  FiSearch,
  FiFilter,
  FiX,
  FiStar,
  FiChevronDown,
  FiLoader,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext";

const Shop = ({ language }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    category: "all",
    priceMin: 0,
    priceMax: 1000,
    sortBy: "featured",
  });
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const API_URL =
    "http://72.60.204.235:8080/api/categories/CategoryWithProducts";

  useEffect(() => {
    fetchCategoriesWithProducts();
  }, []);

  const fetchCategoriesWithProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Failed to fetch data");

      const data = await response.json();
      console.log("Backend Data:", data);
      // Transform categories
      const transformedCategories = data.map((cat) => ({
        id: cat.categoryName.toLowerCase().replace(/\s+/g, "-"),
        name: cat.categoryName,
        description: cat.description,
      }));

      // Extract products
      const extractedProducts = data.flatMap((category) =>
        category.products.map((product) => ({
          id: `prod-${product.id || Math.random().toString(36).substr(2, 9)}`,
          numericId: product.id, // must be a number
          name: {
            english: product.productNameEn,
            hindi: product.productNameEn,
            marathi: product.productNameMr,
          },
          description: {
            english: product.descriptionEn || "",
            hindi: product.descriptionEn || "",
            marathi: product.descriptionMr || "",
          },

          price: product.price,
          category: category.categoryName.toLowerCase().replace(/\s+/g, "-"),
          rating: 4.5,
          reviewCount: Math.floor(Math.random() * 50) + 10,
          image: product.imageUrl,
        }))
      );

      setCategories([
        { id: "all", name: "All Categories" },
        ...transformedCategories,
      ]);
      setAllProducts(extractedProducts);
    } catch (err) {
      setError("Network error. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const translations = {
    english: {
      searchPlaceholder: "Search our traditional snacks...",
      featured: "Featured",
      priceAsc: "Price: Low to High",
      priceDesc: "Price: High to Low",
      rating: "Highest Rated",
      categories: "Categories",
      priceRange: "Price Range",
      customerFavorites: "Customer Favorites",
      noProducts: "No products found",
      noProductsDesc:
        "We couldn't find any products matching your criteria. Try adjusting your filters.",
      resetFilters: "Reset Filters",
      filters: "Filters",
      applyFilters: "Apply Filters",
      min: "Min",
      max: "Max",
    },
    hindi: {
      searchPlaceholder: "हमारे पारंपरिक नाश्ते खोजें...",
      featured: "फीचर्ड",
      priceAsc: "कीमत: कम से उच्च",
      priceDesc: "कीमत: उच्च से कम",
      rating: "उच्चतम रेटेड",
      categories: "श्रेणियाँ",
      priceRange: "मूल्य सीमा",
      customerFavorites: "ग्राहक पसंदीदा",
      noProducts: "कोई उत्पाद नहीं मिला",
      noProductsDesc:
        "हमें आपकी कसौटी से मेल खाने वाला कोई उत्पाद नहीं मिला। अपने फ़िल्टर समायोजित करने का प्रयास करें।",
      resetFilters: "फ़िल्टर रीसेट करें",
      filters: "फिल्टर",
      applyFilters: "फ़िल्टर लागू करें",
      min: "न्यूनतम",
      max: "अधिकतम",
    },
    marathi: {
      searchPlaceholder: "आमचे पारंपरिक नाश्ते शोधा...",
      featured: "फीचर्ड",
      priceAsc: "किंमत: कमी ते जास्त",
      priceDesc: "किंमत: जास्त ते कमी",
      rating: "सर्वोच्च रेटिंग",
      categories: "श्रेण्या",
      priceRange: "किंमत श्रेणी",
      customerFavorites: "ग्राहक आवडी",
      noProducts: "उत्पादने आढळली नाहीत",
      noProductsDesc:
        "आपल्या निकषांशी जुळणारी कोणतीही उत्पादने आम्हाला सापडली नाहीत. आपले फिल्टर समायोजित करण्याचा प्रयत्न करा.",
      resetFilters: "फिल्टर रीसेट करा",
      filters: "फिल्टर",
      applyFilters: "फिल्टर लागू करा",
      min: "किमान",
      max: "कमाल",
    },
  };

  const sortOptions = [
    { value: "featured", label: translations[language].featured },
    { value: "price-asc", label: translations[language].priceAsc },
    { value: "price-desc", label: translations[language].priceDesc },
    { value: "rating", label: translations[language].rating },
  ];

  const filteredProducts = allProducts
    .filter((product) => {
      const matchesSearch =
        product.name[language]
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        product.description[language]
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
      const matchesCategory =
        filters.category === "all" || product.category === filters.category;
      const matchesPrice =
        product.price >= filters.priceMin && product.price <= filters.priceMax;
      return matchesSearch && matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      switch (filters.sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "rating":
          return (b.rating || 0) - (a.rating || 0);
        default:
          return a.id.localeCompare(b.id);
      }
    });

  if (loading) {
    return (
      <div className="min-h-screen bg-amber-55 flex items-center justify-center">
        <div className="text-center">
          <FiLoader className="w-12 h-12 text-amber-600 animate-spin mx-auto mb-4" />
          <p className="text-amber-800">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50">
      <main>
        {/* Hero Section with Parallax Effect */}
        <div className="relative h-96 overflow-hidden">
          <div
            className="absolute inset-0 bg-[url('/shop-banner.jpg')] bg-cover bg-center filter brightness-90"
            style={{ backgroundAttachment: "fixed" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-amber-900/30 to-amber-900/10" />
          <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl font-serif font-bold text-white mb-4 drop-shadow-lg"
            >
              Annapurna Shop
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
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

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
                  placeholder={translations[language].searchPlaceholder}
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
                  <span>{translations[language].filters}</span>
                </button>

                <div className="relative">
                  <select
                    className="appearance-none block w-full pl-4 pr-10 py-2.5 border border-amber-200 rounded-lg leading-5 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-amber-800 transition-all duration-200 cursor-pointer"
                    value={filters.sortBy}
                    onChange={(e) =>
                      setFilters({ ...filters, sortBy: e.target.value })
                    }
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <FiChevronDown className="text-amber-500" />
                  </div>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            {(filters.category !== "all" || filters.priceMax < 1000) && (
              <div className="mt-4 flex flex-wrap gap-2">
                {filters.category !== "all" && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center bg-amber-100 text-amber-800 px-3 py-1.5 rounded-full text-sm"
                  >
                    <span className="capitalize">
                      {categories.find((cat) => cat.id === filters.category)
                        ?.name || filters.category}
                    </span>
                    <button
                      onClick={() =>
                        setFilters({ ...filters, category: "all" })
                      }
                      className="ml-2 text-amber-600 hover:text-amber-800"
                    >
                      <FiX size={16} />
                    </button>
                  </motion.div>
                )}
                {filters.priceMax < 1000 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center bg-amber-100 text-amber-800 px-3 py-1.5 rounded-full text-sm"
                  >
                    <span>Under ₹{filters.priceMax}</span>
                    <button
                      onClick={() => setFilters({ ...filters, priceMax: 1000 })}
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
                  <h3 className="text-lg font-serif font-medium text-amber-900 mb-4 pb-2 border-b border-amber-100">
                    {translations[language].categories}
                  </h3>
                  <div className="space-y-3">
                    {categories.map((category) => (
                      <div key={category.id} className="flex items-center">
                        <button
                          onClick={() =>
                            setFilters({ ...filters, category: category.id })
                          }
                          className={`w-full text-left px-3 py-2 rounded-md transition-colors duration-200 ${
                            filters.category === category.id
                              ? "bg-amber-100 text-amber-800 font-medium"
                              : "text-gray-700 hover:bg-amber-50"
                          }`}
                        >
                          <span className="capitalize">{category.name}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-lg font-serif font-medium text-amber-900 mb-4 pb-2 border-b border-amber-100">
                    {translations[language].priceRange}
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm text-amber-700">
                      <span>₹{filters.priceMin}</span>
                      <span>₹{filters.priceMax}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      value={filters.priceMax}
                      onChange={(e) =>
                        setFilters({
                          ...filters,
                          priceMax: parseInt(e.target.value),
                        })
                      }
                      className="w-full h-1.5 bg-amber-200 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-amber-600"
                    />
                    <div className="flex justify-between text-xs text-amber-600">
                      <span>{translations[language].min}</span>
                      <span>{translations[language].max}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-lg font-serif font-medium text-amber-900 mb-4 pb-2 border-b border-amber-100">
                    {translations[language].customerFavorites}
                  </h3>
                  <div className="space-y-4">
                    {allProducts
                      .filter((p) => p.rating >= 4.5)
                      .slice(0, 3)
                      .map((product) => (
                        <div
                          key={product.id}
                          className="flex items-center space-x-3 group cursor-pointer"
                        >
                          <div className="w-16 h-16 rounded-lg overflow-hidden border border-amber-100">
                            <img
                              src={product.image_url}
                              alt={product.name[language]}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              onError={(e) => {
                                e.target.src = "/products/placeholder.jpg";
                              }}
                            />
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-amber-900 group-hover:text-amber-700 transition-colors">
                              {product.name[language]}
                            </h4>
                            <div className="flex items-center mt-1">
                              {[...Array(5)].map((_, i) => (
                                <FiStar
                                  key={i}
                                  className={`w-3 h-3 ${
                                    i < Math.floor(product.rating || 0)
                                      ? "fill-amber-400 text-amber-400"
                                      : "text-amber-200"
                                  }`}
                                />
                              ))}
                              <span className="text-xs text-amber-600 ml-1">
                                ({product.reviewCount || 0})
                              </span>
                            </div>
                            <p className="text-sm font-medium text-amber-800 mt-1">
                              ₹{product.price}
                            </p>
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
                        <ProductCard
                          product={{
                            ...product,
                            productId: product.numericId,
                            name: product.name[language],
                            description: product.description[language],
                            image: product.image, // ✅ fix
                          }}
                          onAddToCart={() =>
                            addToCart({
                              productId: product.numericId,
                              name: product.name[language],
                              price: product.price,
                              quantity: 1,
                              image: product.image, // ✅ fix
                            })
                          }
                        />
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
                    <h3 className="text-xl font-serif font-medium text-amber-900 mb-2">
                      {translations[language].noProducts}
                    </h3>
                    <p className="text-amber-700 mb-6">
                      {translations[language].noProductsDesc}
                    </p>
                    <button
                      onClick={() => {
                        setSearchTerm("");
                        setFilters({
                          category: "all",
                          priceMin: 0,
                          priceMax: 1000,
                          sortBy: "featured",
                        });
                      }}
                      className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors duration-200"
                    >
                      {translations[language].resetFilters}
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
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30 }}
              className="fixed inset-y-0 right-0 max-w-xs w-full bg-white z-50 shadow-xl overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-serif font-medium text-amber-900">
                    {translations[language].filters}
                  </h2>
                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    className="p-1 rounded-md hover:bg-amber-50 text-gray-500 hover:text-amber-700"
                  >
                    <FiX className="h-6 w-6" />
                  </button>
                </div>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-lg font-medium text-amber-900 mb-4 pb-2 border-b border-amber-100">
                      {translations[language].categories}
                    </h3>
                    <div className="space-y-3">
                      {categories.map((category) => (
                        <div key={category.id} className="flex items-center">
                          <button
                            onClick={() => {
                              setFilters({ ...filters, category: category.id });
                              setMobileFiltersOpen(false);
                            }}
                            className={`w-full text-left px-3 py-2 rounded-md transition-colors duration-200 ${
                              filters.category === category.id
                                ? "bg-amber-100 text-amber-800 font-medium"
                                : "text-gray-700 hover:bg-amber-50"
                            }`}
                          >
                            <span className="capitalize">{category.name}</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium text-amber-900 mb-4 pb-2 border-b border-amber-100">
                      {translations[language].priceRange}
                    </h3>
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm text-amber-700">
                        <span>₹{filters.priceMin}</span>
                        <span>₹{filters.priceMax}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="1000"
                        value={filters.priceMax}
                        onChange={(e) =>
                          setFilters({
                            ...filters,
                            priceMax: parseInt(e.target.value),
                          })
                        }
                        className="w-full h-1.5 bg-amber-200 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-amber-600"
                      />
                      <div className="flex justify-between text-xs text-amber-600">
                        <span>{translations[language].min}</span>
                        <span>{translations[language].max}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium transition-colors duration-200"
                  >
                    {translations[language].applyFilters}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Shop;
