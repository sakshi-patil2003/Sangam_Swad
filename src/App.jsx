import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Category from "./pages/Category";
import ProductDetail from "./pages/ProductDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ReturnsPolicy from "./pages/ReturnsPolicy";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingCartButton from "./components/FloatingCartButton";
import CartPage from "./pages/CartPage";
import Checkout from "./pages/Checkout";
import Login from "./components/Login";

// --- Protected Route Wrapper ---
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function App() {
  // Language state persisted to localStorage
  const [language, setLanguage] = useState(() => localStorage.getItem("app_language") || "english");

  useEffect(() => {
    localStorage.setItem("app_language", language);
  }, [language]);

  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen flex flex-col">
            <Navbar language={language} setLanguage={setLanguage} />
            <main className="flex-grow">
              <Routes>
                <Route path="/Home" element={<Home />} />
                <Route path="/shop" element={<Shop language={language} />} />
                <Route path="/category/:categoryId" element={<Category />} />
                <Route path="/product/:productId" element={<ProductDetail />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/returns-policy" element={<ReturnsPolicy />} />
                <Route
                  path="/cart"
                  element={
                    <ProtectedRoute>
                      <CartPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/checkout"
                  element={
                    <ProtectedRoute>
                      <Checkout />
                    </ProtectedRoute>
                  }
                />
                <Route path="/login" element={<Login />} />
              </Routes>
            </main>
            <Footer />
            <FloatingCartButton />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
