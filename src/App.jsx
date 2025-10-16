import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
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
import Categories from "./pages/Categories";
import FAQ from './components/Faq'

// --- Protected Route ---
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) return <div>Loading...</div>;

  // login ke baad user wapas wahi page jaye jahan se aya
  return isAuthenticated ? (
    children
  ) : (
    <Navigate to="/login" state={{ from: location }} replace />
  );
};

// --- Layout ---
function Layout({ language, setLanguage, children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar language={language} setLanguage={setLanguage} />
      <main className="flex-grow">{children}</main>
      <Footer />
      <FloatingCartButton />
    </div>
  );
}

// --- App ---
function App() {
  const [language, setLanguage] = useState(
    () => localStorage.getItem("app_language") || "english"
  );

  useEffect(() => {
    localStorage.setItem("app_language", language);
  }, [language]);

  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Layout language={language} setLanguage={setLanguage}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/home" element={<Home />} />
              <Route path="/shop" element={<Shop language={language} />} />
              <Route path="/categories" element={<Categories />} /> {/* Add this line */}
              <Route path="/category/:categoryId" element={<Category />} />
              <Route path="/product/:productId" element={<ProductDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/return-policy" element={<ReturnsPolicy />} />
              <Route path="/faq" element={<FAQ />} /> {/* Add this line */}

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

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
