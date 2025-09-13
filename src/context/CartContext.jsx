import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // -----------------------------
  // FETCH USER CART
  // -----------------------------
  const fetchUserCart = async () => {
    if (!user?.email) return;
    setLoading(true);
    try {
      const res = await fetch("https://git-sts-web-deep.onrender.com/api/bucket/items", {
        headers: { email: user.email }
      });
      const data = await res.json();
      if (Array.isArray(data)) {
        setCartItems(
          data.map(item => ({
            id: item.id,              // backend bucketItemId
            numericId: item.productId, // frontend convenience
            name: item.name,
            price: item.price,
            targetPrice: item.targetPrice || item.price,
            quantity: item.quantity || 1,
            image: item.image
          }))
        );
      } else {
        console.warn("Backend response not array:", data);
      }
    } catch (err) {
      console.error("Error fetching cart:", err);
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------
  // ADD TO CART
  // -----------------------------
  const addToCart = async (item, quantity = 1) => {
    const existing = cartItems.find(i => i.numericId === item.numericId);

    if (existing) {
      await updateQuantity(existing.id, existing.quantity + quantity);
    } else {
      const newItem = { ...item, quantity };
      setCartItems(prev => [...prev, newItem]);

      if (!user?.email) return;
      try {
        await fetch("https://git-sts-web-deep.onrender.com/api/bucket/add", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify([{
            productId: item.numericId,
            targetPrice: item.targetPrice || item.price,
            quantity,
            email: user.email
          }])
        });
      } catch (err) {
        console.error("Error adding item to backend cart:", err);
      }
    }
  };

  // -----------------------------
  // REMOVE ITEM
  // -----------------------------
  const removeFromCart = async (bucketItemId) => {
    if (!bucketItemId) return;
    try {
      const res = await fetch(`https://git-sts-web-deep.onrender.com/api/bucket/item/${bucketItemId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json", email: user.email }
      });
      if (!res.ok) throw new Error("Failed to remove item");
      setCartItems(prev => prev.filter(i => i.id !== bucketItemId));
    } catch (err) {
      console.error("Error removing item:", err);
      throw err;
    }
  };

  // -----------------------------
  // UPDATE QUANTITY
  // -----------------------------
  const updateQuantity = async (bucketItemId, quantity) => {
    if (quantity < 1) quantity = 1;

    // Frontend update
    setCartItems(prev =>
      prev.map(i => i.id === bucketItemId ? { ...i, quantity } : i)
    );

    if (!user?.email) return;

    try {
      let res = await fetch(`https://git-sts-web-deep.onrender.com/api/bucket/item/${bucketItemId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", email: user.email },
        body: JSON.stringify({ quantity })
      });

      if (res.status === 405) {
        res = await fetch(`https://git-sts-web-deep.onrender.com/api/bucket/item/${bucketItemId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json", email: user.email },
          body: JSON.stringify({ quantity })
        });
      }

      if (!res.ok) throw new Error("Failed to update quantity in backend");
    } catch (err) {
      console.error("Error updating quantity:", err);
    }
  };

  // -----------------------------
  // CLEAR CART
  // -----------------------------
  const clearCart = async () => {
    setCartItems([]);
    if (!user?.email) return;

    try {
      await fetch("https://git-sts-web-deep.onrender.com/api/bucket/items/clear", {
        method: "DELETE",
        headers: { "Content-Type": "application/json", email: user.email }
      });
    } catch (err) {
      console.error("Error clearing cart:", err);
    }
  };

  // -----------------------------
  // CART TOTALS
  // -----------------------------
  const cartCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);
  const cartTotal = cartItems.reduce((acc, i) => acc + (i.targetPrice || i.price) * i.quantity, 0);

  // -----------------------------
  // FETCH CART ON LOGIN
  // -----------------------------
  useEffect(() => {
    fetchUserCart();
  }, [user]);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartCount,
      cartTotal,
      loading
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
