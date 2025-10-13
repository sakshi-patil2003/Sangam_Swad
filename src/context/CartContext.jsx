import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // -----------------------------
  // GUEST CART (Local Storage)
  // -----------------------------
  const getGuestCart = () => {
    try {
      const guestCart = localStorage.getItem("guestCart");
      return guestCart ? JSON.parse(guestCart) : [];
    } catch {
      return [];
    }
  };

  const saveGuestCart = (items) => {
    localStorage.setItem("guestCart", JSON.stringify(items));
  };

  const clearGuestCart = () => {
    localStorage.removeItem("guestCart");
  };

  // -----------------------------
  // FETCH USER CART FROM BACKEND
  // -----------------------------
  const fetchUserCart = async () => {
    if (!user?.email) {
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://72.60.204.235:8080/api/bucket/items", {
        headers: { email: user.email },
      });

      if (res.ok) {
        const data = await res.json();

        if (Array.isArray(data)) {
          const formattedItems = data.map((item) => ({
            id: item.id,
            numericId: item.productId,
            name: item.name,
            price: item.price,
            targetPrice: item.targetPrice || item.price,
            quantity: item.quantity || 1,
            image: item.image,
          }));

          setCartItems(formattedItems);
        } else {
          setCartItems([]);
        }
      } else {
        setCartItems([]);
      }
    } catch (err) {
      console.error("Error fetching cart:", err);
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------
  // SYNC GUEST CART TO BACKEND AFTER LOGIN
  // -----------------------------
  const syncGuestCartToBackend = async (guestItems) => {
    if (!user?.email || !guestItems.length) {
      return;
    }

    try {
      // Guest cart items ko backend me add karo
      const response = await fetch("http://72.60.204.235:8080/api/bucket/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          guestItems.map((item) => ({
            productId: item.numericId,
            targetPrice: item.targetPrice || item.price,
            quantity: item.quantity,
            email: user.email,
          }))
        ),
      });

      if (response.ok) {
        // Guest cart clear karo
        clearGuestCart();

        // IMPORTANT: Sync ke baad fresh cart fetch karo
        await fetchUserCart();
      } else {
        const errorText = await response.text();
      }
    } catch (err) {}
  };

  // -----------------------------
  // ADD TO CART (Guest + User)
  // -----------------------------
  const addToCart = async (item, quantity = 1) => {
    // Agar user authenticated nahi hai (guest)
    if (!isAuthenticated || !user?.email) {
      const guestItems = getGuestCart();
      const existingIndex = guestItems.findIndex(
        (i) => i.numericId === item.numericId
      );

      let updatedItems;
      if (existingIndex >= 0) {
        // Existing item - quantity update
        updatedItems = guestItems.map((i, index) =>
          index === existingIndex
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      } else {
        // New item add
        const newItem = {
          ...item,
          quantity,
          id: `guest_${Date.now()}`,
        };
        updatedItems = [...guestItems, newItem];
      }

      setCartItems(updatedItems);
      saveGuestCart(updatedItems);
      return;
    }

    // Agar user authenticated hai - backend me add karo
    try {
      const existing = cartItems.find((i) => i.numericId === item.numericId);

      if (existing) {
        await updateQuantity(existing.id, existing.quantity + quantity);
      } else {
        // Backend me add karo
        const response = await fetch(
          "http://72.60.204.235:8080/api/bucket/add",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify([
              {
                productId: item.numericId,
                targetPrice: item.targetPrice || item.price,
                quantity,
                email: user.email,
              },
            ]),
          }
        );

        if (response.ok) {
          // Refresh cart from backend to get actual IDs
          await fetchUserCart();
        }
      }
    } catch (err) {
      console.error("Error adding to cart:", err);
    }
  };

  // -----------------------------
  // REMOVE ITEM
  // -----------------------------
  const removeFromCart = async (itemId) => {
    // Agar guest hai
    if (!isAuthenticated) {
      const guestItems = getGuestCart();
      const updatedItems = guestItems.filter((i) => i.id !== itemId);
      setCartItems(updatedItems);
      saveGuestCart(updatedItems);
      return;
    }

    // Agar user hai - backend se remove karo
    try {
      const res = await fetch(
        `http://72.60.204.235:8080/api/bucket/item/${itemId}`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json", email: user.email },
        }
      );

      if (res.ok) {
        // Backend success - local state update
        setCartItems((prev) => prev.filter((i) => i.id !== itemId));
      } else {
      }
    } catch (err) {
      console.error("Error removing item:", err);
    }
  };

  // -----------------------------
  // UPDATE QUANTITY
  // -----------------------------
  const updateQuantity = async (itemId, quantity) => {
    if (quantity < 1) quantity = 1;

    // Agar guest hai
    if (!isAuthenticated) {
      const guestItems = getGuestCart();
      const updatedItems = guestItems.map((i) =>
        i.id === itemId ? { ...i, quantity } : i
      );
      setCartItems(updatedItems);
      saveGuestCart(updatedItems);
      return;
    }

    // Agar user hai - backend update
    try {
      let res = await fetch(
        `http://72.60.204.235:8080/api/bucket/item/${itemId}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json", email: user.email },
          body: JSON.stringify({ quantity }),
        }
      );

      if (res.status === 405) {
        res = await fetch(
          `http://72.60.204.235:8080/api/bucket/item/${itemId}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json", email: user.email },
            body: JSON.stringify({ quantity }),
          }
        );
      }

      if (res.ok) {
        // Backend success - local state update
        setCartItems((prev) =>
          prev.map((i) => (i.id === itemId ? { ...i, quantity } : i))
        );
      }
    } catch (err) {
      console.error("Error updating quantity:", err);
    }
  };

  // -----------------------------
  // CLEAR CART
  // -----------------------------
  const clearCart = async () => {
    // Agar guest hai
    if (!isAuthenticated) {
      setCartItems([]);
      clearGuestCart();
      return;
    }

    // Agar user hai - backend clear
    try {
      const res = await fetch(
        "http://72.60.204.235:8080/api/bucket/items/clear",
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json", email: user.email },
        }
      );

      if (res.ok) {
        setCartItems([]);
      }
    } catch (err) {
      console.error("Error clearing cart:", err);
    }
  };

  // -----------------------------
  // AUTH STATE CHANGE HANDLER - FIXED VERSION
  // -----------------------------
  useEffect(() => {
    if (isAuthenticated && user?.email) {
      // User login kiya
      const guestItems = getGuestCart();

      if (guestItems.length > 0) {
        // Guest cart hai - pehle sync karo, phir fetch karo
        syncGuestCartToBackend(guestItems);
      } else {
        // Guest cart nahi hai - direct fetch karo
        fetchUserCart();
      }
    } else {
      // User logout kiya - guest cart show karo
      const guestItems = getGuestCart();
      setCartItems(guestItems);
    }
  }, [isAuthenticated, user?.email]);

  // -----------------------------
  // CART TOTALS
  // -----------------------------
  const cartCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);
  const cartTotal = cartItems.reduce(
    (acc, i) => acc + (i.targetPrice || i.price) * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        loading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
