import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiMenu,
  FiX,
  FiPhone,
  FiMail,
  FiHome,
  FiLogOut,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginData, setLoginData] = useState({
    mobile: "",
    email: "",
    address: "",
    remember: false,
  });

  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const { cartCount } = useCart();

  const translations = {
    home: "Home",
    shop: "Categories",
    categories: "Shop",
    about: "About",
    contact: "Contact",
    returns: "Returns Policy",
    login: "Login",
    logout: "Logout",
    searchPlaceholder: "Search products...",
    mobileNumber: "Mobile Number",
    email: "Email Address",
    address: "Address",
    rememberMe: "Remember me",
    submit: "Submit",
    loginTitle: "Login / Register",
    cancel: "Cancel",
    welcome: "Welcome",
    myAccount: "My Account",
    wishlist: "Wishlist",
    orders: "Orders",
    profile: "Profile",
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navItems = [
    { name: translations.home, path: "/" },
    { name: translations.shop, path: "/shop" },
    { name: translations.categories, path: "/categories" },
    { name: translations.about, path: "/about" },
    { name: translations.contact, path: "/contact" },
    { name: translations.returns, path: "/return-policy" },
  ];

  const handleLoginChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLoginData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    console.log("Login data:", loginData);
    setLoginModalOpen(false);
    navigate("/login");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
    setMobileMenuOpen(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        className={`fixed w-full z-50 transition-all duration-500 ${
          scrolled ? "bg-white shadow-lg py-3" : "bg-white py-4"
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              to="/"
              className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent tracking-tight hover:scale-105 transition-transform duration-300 flex-shrink-0"
            >
              Sangam Swad
              <span className="text-xs font-normal text-amber-800 ml-2 align-super">
                ®
              </span>
            </Link>

            {/* Navigation Items and Search Bar in one row */}
            <div className="hidden lg:flex items-center space-x-8 flex-1 justify-center mx-8">
              {/* Navigation Items */}
              <div className="flex space-x-8">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`relative text-gray-800 hover:text-amber-600 transition-all duration-300 group font-medium whitespace-nowrap`}
                  >
                    {item.name}
                    <motion.span
                      initial={{ width: 0 }}
                      animate={{
                        width: location.pathname === item.path ? "100%" : 0,
                      }}
                      className="absolute bottom-0 left-0 h-0.5 bg-amber-600"
                    />
                    <span className="absolute bottom-0 left-0 h-0.5 bg-amber-600 w-0 group-hover:w-full transition-all duration-300"></span>
                  </Link>
                ))}
              </div>

              {/* Search Bar */}
              <div className="flex-1 max-w-md">
                <form onSubmit={handleSearchSubmit} className="w-full">
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={translations.searchPlaceholder}
                      className="w-full bg-white border-2 border-gray-300 rounded-full py-2 px-6 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300"
                    />
                    <button
                      type="submit"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-amber-500 hover:bg-amber-600 text-white p-1.5 rounded-full transition-all duration-300"
                    >
                      <FiSearch className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center space-x-6 flex-shrink-0">
              {/* Wishlist */}
              <Link to="/wishlist" className="p-2 relative">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                </motion.div>
              </Link>

              {/* Cart */}
              <Link to="/cart" className="p-2 relative">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FiShoppingBag className="w-5 h-5 text-gray-800 hover:text-amber-600 transition" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-amber-600 text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium text-white">
                      {cartCount > 99 ? "99+" : cartCount}
                    </span>
                  )}
                </motion.div>
              </Link>

              {/* User Account */}
              {isAuthenticated ? (
                <div className="flex items-center space-x-4">
                  <div className="relative group">
                    <button className="flex items-center space-x-2 text-gray-800 hover:text-amber-600 transition">
                      <FiUser className="w-5 h-5" />
                      <span className="font-medium">
                        {user?.username || user?.email?.split('@')[0]}
                      </span>
                    </button>
                    
                    {/* Dropdown Menu */}
                    <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                      <div className="py-2">
                        <Link 
                          to="/profile" 
                          className="block px-4 py-2 text-gray-800 hover:bg-amber-50 hover:text-amber-600 transition"
                        >
                          {translations.profile}
                        </Link>
                        <Link 
                          to="/orders" 
                          className="block px-4 py-2 text-gray-800 hover:bg-amber-50 hover:text-amber-600 transition"
                        >
                          {translations.orders}
                        </Link>
                        <Link 
                          to="/wishlist" 
                          className="block px-4 py-2 text-gray-800 hover:bg-amber-50 hover:text-amber-600 transition"
                        >
                          {translations.wishlist}
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 text-gray-800 hover:bg-amber-50 hover:text-amber-600 transition border-t border-gray-100"
                        >
                          {translations.logout}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate("/login")}
                  className="bg-gradient-to-r from-amber-600 to-amber-800 px-6 py-2 rounded-full text-white font-medium shadow-lg hover:shadow-amber-500/30 transition-all flex items-center space-x-2"
                >
                  <FiUser className="w-4 h-4" />
                  <span>{translations.login}</span>
                </motion.button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-gray-800 focus:outline-none p-2"
            >
              {mobileMenuOpen ? (
                <FiX className="w-6 h-6" />
              ) : (
                <FiMenu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-0 right-0 bg-white z-40 lg:hidden shadow-xl border-t border-gray-200"
          >
            <div className="container mx-auto px-6 py-4">
              {/* Mobile Search Bar */}
              <div className="mb-6">
                <form onSubmit={handleSearchSubmit} className="w-full">
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={translations.searchPlaceholder}
                      className="w-full bg-white border-2 border-gray-300 rounded-full py-3 px-6 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300"
                    />
                    <button
                      type="submit"
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-amber-500 hover:bg-amber-600 text-white p-2 rounded-full transition-all duration-300"
                    >
                      <FiSearch className="w-5 h-5" />
                    </button>
                  </div>
                </form>
              </div>

              <div className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`text-gray-800 hover:text-amber-600 text-lg py-3 border-b border-gray-100 transition ${
                      location.pathname === item.path
                        ? "text-amber-600 font-medium"
                        : ""
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}

                {/* Mobile Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex space-x-4">
                    <Link 
                      to="/wishlist" 
                      className="p-3 bg-gray-100 rounded-full hover:bg-amber-100 transition"
                    >
                    </Link>
                    <Link 
                      to="/cart" 
                      className="p-3 bg-gray-100 rounded-full hover:bg-amber-100 transition relative"
                    >
                      <FiShoppingBag className="w-5 h-5 text-gray-800" />
                      {cartCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-amber-600 text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium text-white">
                          {cartCount}
                        </span>
                      )}
                    </Link>
                  </div>
                  
                  {isAuthenticated ? (
                    <div className="flex flex-col space-y-3">
                      <span className="text-amber-700 text-sm font-medium">
                        {translations.welcome}, {user?.username || user?.email?.split('@')[0]}
                      </span>
                      <div className="flex space-x-2">
                        <Link
                          to="/profile"
                          className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full hover:bg-gray-200 text-sm"
                        >
                          {translations.profile}
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full hover:bg-gray-200 text-sm"
                        >
                          {translations.logout}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        navigate("/login");
                      }}
                      className="bg-gradient-to-r from-amber-600 to-amber-800 px-6 py-3 rounded-full text-white font-medium text-sm"
                    >
                      {translations.login}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Login Modal */}
      <AnimatePresence>
        {loginModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden"
            >
              <div className="bg-amber-600 p-6 text-white">
                <h2 className="text-2xl font-bold">
                  {translations.loginTitle}
                </h2>
              </div>

              <form onSubmit={handleLoginSubmit} className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiPhone className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      name="mobile"
                      value={loginData.mobile}
                      onChange={handleLoginChange}
                      placeholder={translations.mobileNumber}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiMail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={loginData.email}
                      onChange={handleLoginChange}
                      placeholder={translations.email}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiHome className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      name="address"
                      value={loginData.address}
                      onChange={handleLoginChange}
                      placeholder={translations.address}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="remember"
                      checked={loginData.remember}
                      onChange={handleLoginChange}
                      id="remember"
                      className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                    />
                    <label
                      htmlFor="remember"
                      className="ml-2 block text-sm text-gray-700"
                    >
                      {translations.rememberMe}
                    </label>
                  </div>
                </div>

                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setLoginModalOpen(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                  >
                    {translations.cancel}
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 transition"
                  >
                    {translations.submit}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;