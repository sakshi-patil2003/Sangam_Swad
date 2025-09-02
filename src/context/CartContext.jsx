import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

// Create the context
const CartContext = createContext();

// Create the provider component
export const CartProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [cartItems, setCartItems] = useState([]);

  // Load cart from localStorage when user changes
  useEffect(() => {
    if (isAuthenticated && user) {
      // Load user-specific cart from localStorage
      const userCartKey = `cart_${user.id}`;
      const savedCart = localStorage.getItem(userCartKey);
      
      // If user has a saved cart, use it, otherwise check for guest cart
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      } else {
        // Check if there's a guest cart and migrate it to user cart
        const guestCart = localStorage.getItem('guest_cart');
        if (guestCart) {
          setCartItems(JSON.parse(guestCart));
          localStorage.setItem(userCartKey, guestCart);
          localStorage.removeItem('guest_cart');
        }
      }
    } else {
      // Load guest cart if not authenticated
      const guestCart = localStorage.getItem('guest_cart');
      setCartItems(guestCart ? JSON.parse(guestCart) : []);
    }
  }, [user, isAuthenticated]);

  // Save cart to localStorage when cartItems change
  useEffect(() => {
    if (isAuthenticated && user) {
      // Save user-specific cart to localStorage
      const userCartKey = `cart_${user.id}`;
      localStorage.setItem(userCartKey, JSON.stringify(cartItems));
    } else {
      // Save to guest cart if not authenticated
      localStorage.setItem('guest_cart', JSON.stringify(cartItems));
    }
  }, [cartItems, user, isAuthenticated]);

  const addToCart = (product, quantity = 1) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, { ...product, quantity }];
    });
    
    return { success: true };
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        isAuthenticated
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Create a custom hook for using the context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// Named export for the context itself (optional)
export { CartContext };