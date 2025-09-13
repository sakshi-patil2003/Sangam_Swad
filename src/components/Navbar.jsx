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
  FiSend,
  FiLogOut,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Navbar = ({ language = "english", setLanguage = () => {} }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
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
    english: {
      home: "Home",
      shop: "Shop",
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
      privacyText: "We respect your privacy. Unsubscribe at any time.",
      newsletterTitle: "Join Our Newsletter",
      newsletterDesc:
        "Subscribe to receive updates on new products, special offers, and traditional cooking tips.",
      stayUpdated: "Stay Updated",
      newsletterOffer: "Get exclusive offers and traditional recipes",
      welcome: "Welcome",
    },
    hindi: {
      home: "होम",
      shop: "दुकान",
      about: "हमारे बारे में",
      contact: "संपर्क करें",
      returns: "वापसी नीति",
      login: "लॉग इन",
      logout: "लॉग आउट",
      searchPlaceholder: "उत्पाद खोजें...",
      mobileNumber: "मोबाइल नंबर",
      email: "ईमेल पता",
      address: "पता",
      rememberMe: "मुझे याद रखें",
      submit: "जमा करें",
      loginTitle: "लॉगिन / पंजीकरण",
      cancel: "रद्द करें",
      privacyText:
        "हम आपकी गोपनीयता का सम्मान करते हैं। किसी भी समय अनसब्सक्राइब करें।",
      newsletterTitle: "हमारे न्यूज़लेटर से जुड़ें",
      newsletterDesc:
        "नए उत्पादों, विशेष ऑफ़र और पारंपरिक खाना पकाने की युक्तियों के अपडेट प्राप्त करने के लिए सदस्यता लें।",
      stayUpdated: "अपडेट रहें",
      newsletterOffer: "विशेष ऑफ़र और पारंपरिक व्यंजनों प्राप्त करें",
      welcome: "स्वागत है",
    },
    marathi: {
      home: "मुख्यपृष्ठ",
      shop: "दुकान",
      about: "आमच्याबद्दल",
      contact: "संपर्क",
      returns: "रिटर्न पॉलिसी",
      login: "लॉगिन",
      logout: "लॉगआउट",
      searchPlaceholder: "उत्पाद शोधा...",
      mobileNumber: "मोबाइल नंबर",
      email: "ईमेल पत्ता",
      address: "पत्ता",
      rememberMe: "मला लक्षात ठेवा",
      submit: "सबमिट करा",
      loginTitle: "लॉगिन / नोंदणी",
      cancel: "रद्द करा",
      privacyText:
        "आम्ही तुमच्या गोपनीयतेचा आदर करतो. कोणत्याही वेळी अनसब्सक्राइब करू शकता.",
      newsletterTitle: "आमच्या न्यूझलेटरमध्ये सामील व्हा",
      newsletterDesc:
        "नवीन उत्पादने, विशेष ऑफर आणि पारंपारिक स्वयंपाकाच्या टिप्सच्या अद्यतनांसाठी सदस्यता घ्या.",
      stayUpdated: "अद्ययावत रहा",
      newsletterOffer: "विशेष ऑफर आणि पारंपारिक पाककृती मिळवा",
      welcome: "स्वागत आहे",
    },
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
    { name: translations[language].home, path: "/Home" },
    { name: translations[language].shop, path: "/shop" },
    { name: translations[language].about, path: "/about" },
    { name: translations[language].contact, path: "/contact" },
    { name: translations[language].returns, path: "/returns-policy" },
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
  // inside Navbar component (replace current language handling)
  const initialLang = () => {
    // priority: localStorage -> prop -> default 'english'
    return localStorage.getItem("app_language") || language || "english";
  };

  const [languageState, setLanguageState] = useState(initialLang);

  // If parent passes a different `language` prop later, sync it
  useEffect(() => {
    if (language && language !== languageState) {
      setLanguageState(language);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  // whenever languageState changes, persist and notify parent (if setter provided)
  useEffect(() => {
    try {
      localStorage.setItem("app_language", languageState);
    } catch (e) {
      // ignore localStorage errors in private mode
    }
    if (typeof setLanguage === "function") {
      setLanguage(languageState); // optional: keep parent in sync
    }
  }, [languageState, setLanguage]);

  const handleLanguageChange = (value) => {
    setLanguageState(value);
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
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link
              to="/"
              className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent tracking-tight"
            >
              Annapurna
              <span className="text-xs font-normal text-amber-800 ml-2 align-super">
                ®
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`relative text-gray-800 hover:text-amber-600 transition-all duration-300 group`}
                >
                  {item.name}
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{
                      width: location.pathname === item.path ? "100%" : 0,
                    }}
                    className="absolute bottom-0 left-0 h-px bg-amber-600"
                  />
                  <span className="absolute bottom-0 left-0 h-px bg-amber-600 w-0 group-hover:w-full transition-all duration-300"></span>
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center space-x-6">
              <div className="relative">
                <select
                  value={languageState}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                  aria-label="Select language"
                  className="bg-white border border-gray-300 text-gray-800 rounded-full px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option value="english">English</option>
                  <option value="hindi">हिंदी</option>
                  <option value="marathi">मराठी</option>
                </select>
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 relative"
              >
                <FiSearch className="w-5 h-5 text-gray-800 hover:text-amber-600 transition" />
              </motion.button>

              <Link to="/cart" className="p-2 relative">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FiShoppingBag className="w-5 h-5 text-gray-800 hover:text-amber-600 transition" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-amber-600 text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium text-white">
                      {cartCount}
                    </span>
                  )}
                </motion.div>
              </Link>

              {isAuthenticated ? (
                <div className="flex items-center space-x-4">
                  <span className="text-amber-700">
                     {user?.username }
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleLogout}
                    className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full hover:bg-gray-200 transition-all flex items-center space-x-2"
                  >
                    <FiLogOut className="w-4 h-4" />
                    <span>{translations[language].logout}</span>
                  </motion.button>
                </div>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate("/login")}
                  className="bg-gradient-to-r from-amber-600 to-amber-800 px-6 py-2 rounded-full text-white font-medium shadow-lg hover:shadow-amber-500/30 transition-all flex items-center space-x-2"
                >
                  <FiUser className="w-4 h-4" />
                  <span>{translations[language].login}</span>
                </motion.button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-gray-800 focus:outline-none"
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
              <div className="flex flex-col space-y-6">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`text-gray-800 hover:text-amber-600 text-lg py-2 border-b border-gray-100 ${
                      location.pathname === item.path
                        ? "text-amber-600 font-medium"
                        : ""
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-4">
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full bg-white border border-gray-300 text-gray-800 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="english">English</option>
                    <option value="hindi">हिंदी</option>
                    <option value="marathi">मराठी</option>
                  </select>
                </div>
                <div className="flex items-center space-x-4 pt-4">
                  <button className="p-2" onClick={() => setSearchOpen(true)}>
                    <FiSearch className="w-5 h-5 text-gray-800 hover:text-amber-600 transition" />
                  </button>
                  <Link to="/cart" className="p-2 relative">
                    <FiShoppingBag className="w-5 h-5 text-gray-800 hover:text-amber-600 transition" />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-amber-600 text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium text-white">
                        {cartCount}
                      </span>
                    )}
                  </Link>
                  {isAuthenticated ? (
                    <div className="flex items-center space-x-4">
                      <span className="text-amber-700 text-sm">
                        {translations[language].welcome}, {user?.name || user?.email || user?.mobile}
                      </span>
                      <button
                        onClick={handleLogout}
                        className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full hover:bg-gray-200 text-sm"
                      >
                        {translations[language].logout}
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        navigate("/login");
                      }}
                      className="bg-gradient-to-r from-amber-600 to-amber-800 px-6 py-2 rounded-full text-white font-medium text-sm"
                    >
                      {translations[language].login}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-0 right-0 bg-white z-40 shadow-xl border-t border-gray-200"
          >
            <div className="container mx-auto px-6 py-4">
              <div className="relative max-w-2xl mx-auto">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={translations[language].searchPlaceholder}
                  className="w-full bg-white border border-gray-300 rounded-full py-3 px-5 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
                <button
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-amber-600"
                  onClick={() => setSearchOpen(false)}
                >
                  <FiSearch className="w-5 h-5" />
                </button>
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
                  {translations[language].loginTitle}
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
                      placeholder={translations[language].mobileNumber}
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
                      placeholder={translations[language].email}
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
                      placeholder={translations[language].address}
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
                      {translations[language].rememberMe}
                    </label>
                  </div>
                </div>

                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setLoginModalOpen(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    {translations[language].cancel}
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                  >
                    {translations[language].submit}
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