import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FiShoppingCart, FiX, FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const Cart = ({ onClose }) => {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity,
    cartTotal, 
    cartCount,
    loading 
  } = useCart();
  
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [updatingItem, setUpdatingItem] = useState(null);

  const handleCheckout = () => {
    onClose(); // Cart band karo
    if (isAuthenticated) {
      navigate('/checkout');
    } else {
      // Login page pe redirect karo with return URL
      navigate('/login', { 
        state: { from: '/checkout' } 
      });
    }
  };

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setUpdatingItem(itemId);
    try {
      await updateQuantity(itemId, newQuantity);
    } catch (error) {
      console.error('Failed to update quantity:', error);
    } finally {
      setUpdatingItem(null);
    }
  };

  const handleRemoveItem = async (itemId) => {
    setUpdatingItem(itemId);
    try {
      await removeFromCart(itemId);
    } catch (error) {
      console.error('Failed to remove item:', error);
    } finally {
      setUpdatingItem(null);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
      <div className="bg-white w-full max-w-md h-full overflow-y-auto">
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold">
            <FiShoppingCart className="inline mr-2" />
            Cart ({cartCount})
          </h2>
          <button 
            onClick={onClose} 
            className="text-gray-500 hover:text-gray-700"
            disabled={loading}
          >
            <FiX size={24} />
          </button>
        </div>

        {loading && (
          <div className="p-4 text-center">
            <p>Loading cart...</p>
          </div>
        )}

        {!loading && cartItems.length === 0 ? (
          <div className="p-8 text-center">
            <FiShoppingCart size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">Your cart is empty</p>
            <button 
              onClick={onClose}
              className="mt-4 px-4 py-2 bg-amber-500 text-white rounded hover:bg-amber-600"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="divide-y">
              {cartItems.map(item => (
                <div key={item.id} className="p-4 flex items-center">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="ml-4 flex-1">
                    <h3 className="font-medium text-sm">{item.name}</h3>
                    <p className="text-amber-600 font-bold">₹{item.price}</p>
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center mt-2">
                      <button 
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        disabled={updatingItem === item.id || item.quantity <= 1}
                        className="p-1 border rounded-l bg-gray-100 disabled:opacity-50"
                      >
                        <FiMinus size={14} />
                      </button>
                      <span className="px-3 py-1 border-t border-b text-sm">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        disabled={updatingItem === item.id}
                        className="p-1 border rounded-r bg-gray-100 disabled:opacity-50"
                      >
                        <FiPlus size={14} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="text-right ml-4">
                    <p className="text-amber-600 font-bold mb-2">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button 
                      onClick={() => handleRemoveItem(item.id)}
                      disabled={updatingItem === item.id}
                      className="text-gray-400 hover:text-red-500 p-1 disabled:opacity-50"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-4 border-t">
              <div className="flex justify-between font-bold text-lg mb-4">
                <span>Subtotal:</span>
                <span>₹{cartTotal.toFixed(2)}</span>
              </div>
              
              {!isAuthenticated && (
                <div className="bg-amber-100 border border-amber-300 p-3 rounded mb-4">
                  <p className="text-amber-800 text-sm">
                    <strong>Guest Checkout:</strong> You'll need to login to complete your purchase.
                  </p>
                </div>
              )}
              
              <button 
                onClick={handleCheckout}
                disabled={loading || cartItems.length === 0}
                className="w-full py-3 bg-amber-500 text-white rounded hover:bg-amber-600 disabled:opacity-50"
              >
                {isAuthenticated ? 'Proceed to Checkout' : 'Login to Checkout'}
              </button>
              
              <button 
                onClick={onClose}
                className="w-full py-2 mt-2 border border-gray-300 rounded hover:bg-gray-50"
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;