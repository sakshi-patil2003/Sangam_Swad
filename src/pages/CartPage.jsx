// CartPage.jsx
import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import {
  FiTrash2,
  FiChevronLeft,
  FiShoppingCart,
  FiPlus,
  FiMinus,
} from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";

const CartPage = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
    cartCount,
    clearCart,
    loading,
  } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [updatingItems, setUpdatingItems] = useState({});

  // -----------------------------
  // CHECKOUT HANDLER
  // -----------------------------
  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: "/checkout" } });
    } else {
      navigate("/checkout");
    }
  };

  // -----------------------------
  // QUANTITY CHANGE
  // -----------------------------
  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) newQuantity = 1;
    setUpdatingItems((prev) => ({ ...prev, [itemId]: true }));
    try {
      await updateQuantity(itemId, newQuantity);
    } catch (error) {
      console.error("Failed to update quantity:", error);
    } finally {
      setUpdatingItems((prev) => ({ ...prev, [itemId]: false }));
    }
  };

  // -----------------------------
  // REMOVE ITEM
  // -----------------------------
  const handleRemoveItem = async (itemId) => {
    setUpdatingItems((prev) => ({ ...prev, [itemId]: true }));
    try {
      await removeFromCart(itemId);
    } catch (error) {
      console.error("Failed to remove item:", error);
    } finally {
      setUpdatingItems((prev) => ({ ...prev, [itemId]: false }));
    }
  };

  // -----------------------------
  // CLEAR CART
  // -----------------------------
  const handleClearCart = async () => {
    if (window.confirm("Are you sure you want to clear your cart?")) {
      try {
        await clearCart();
      } catch (error) {
        console.error("Failed to clear cart:", error);
      }
    }
  };

  // -----------------------------
  // LOADING STATE
  // -----------------------------
  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500 mx-auto"></div>
          <p className="mt-4">Loading your cart...</p>
        </div>
      </div>
    );
  }

  // -----------------------------
  // CART PAGE JSX
  // -----------------------------
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="flex items-center text-amber-600 mb-6">
          <FiChevronLeft className="mr-1" /> Continue Shopping
        </Link>

        <h1 className="text-3xl font-bold mb-8 flex items-center">
          <FiShoppingCart className="mr-3" /> Your Cart ({cartCount})
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <FiShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-medium mb-4">Your cart is empty</h2>
            <Link
              to="/shop"
              className="inline-block px-6 py-3 bg-amber-500 text-white rounded hover:bg-amber-600"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <>
            <div className="divide-y divide-gray-200">
              {cartItems.map((item) => (
                <div key={item.id} className="py-6 flex flex-col sm:flex-row">
                  <div className="flex-shrink-0 mb-4 sm:mb-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-32 h-32 object-cover rounded"
                    />
                  </div>
                  <div className="sm:ml-6 flex-1">
                    <div className="flex justify-between">
                      <h3 className="text-lg font-medium">{item.name}</h3>
                      <p className="text-lg font-bold">₹{item.price}</p>
                    </div>

                    <p className="text-gray-600 mt-1">
                      Quantity: {item.quantity}
                    </p>
                    <p className="text-amber-600 font-bold mt-1">
                      Total: ₹
                      {(
                        (item.targetPrice || item.price) * item.quantity
                      ).toFixed(2)}
                    </p>

                    <div className="mt-4 flex items-center">
                      <button
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity - 1)
                        }
                        disabled={updatingItems[item.id] || item.quantity <= 1}
                        className="px-3 py-1 border rounded-l bg-gray-100 disabled:opacity-50 flex items-center"
                      >
                        <FiMinus size={14} />
                      </button>
                      <span className="px-4 py-1 border-t border-b">
                        {updatingItems[item.id] ? "..." : item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity + 1)
                        }
                        disabled={updatingItems[item.id]}
                        className="px-3 py-1 border rounded-r bg-gray-100 disabled:opacity-50 flex items-center"
                      >
                        <FiPlus size={14} />
                      </button>

                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        disabled={updatingItems[item.id]}
                        className="ml-6 text-red-500 hover:text-red-700 flex items-center disabled:opacity-50"
                      >
                        <FiTrash2 className="mr-1" />{" "}
                        {updatingItems[item.id] ? "Removing..." : "Remove"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t pt-6">
              <div className="flex justify-between items-center mb-6">
                <button
                  onClick={handleClearCart}
                  className="text-red-500 hover:text-red-700 disabled:opacity-50"
                  disabled={
                    Object.values(updatingItems).some((val) => val) || loading
                  }
                >
                  Clear Cart
                </button>
                <div className="text-right">
                  <p className="text-gray-600">Subtotal ({cartCount} items)</p>
                  <p className="text-2xl font-bold">₹{cartTotal.toFixed(2)}</p>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="block w-full py-3 bg-amber-500 text-white text-center rounded hover:bg-amber-600 font-medium disabled:opacity-50"
                disabled={Object.values(updatingItems).some((val) => val)}
              >
                {isAuthenticated ? "Proceed to Checkout" : "Login to Checkout"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartPage;
