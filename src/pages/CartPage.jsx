import React from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FiTrash2, FiChevronLeft, FiShoppingCart, FiLogIn } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';

const CartPage = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
    cartCount,
    clearCart,
    isAuthenticated
  } = useCart();
  
  const { user } = useAuth();
  const navigate = useNavigate();

const handleCheckout = () => {
  if (!isAuthenticated) {
    navigate('/login', { state: { from: '/checkout' } });
  } else {
    navigate('/checkout');
  }
};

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
            {!isAuthenticated && (
              <div className="bg-amber-100 border border-amber-300 p-4 rounded mb-6">
                <p className="text-amber-800">
                  You're shopping as a guest. <Link to="/login" className="font-medium underline">Login or register</Link> to save your cart and checkout.
                </p>
              </div>
            )}
            
            <div className="divide-y divide-gray-200">
              {cartItems.map(item => (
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
                    <div className="mt-4 flex items-center">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-1 border rounded-l bg-gray-100"
                      >
                        -
                      </button>
                      <span className="px-4 py-1 border-t border-b">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 border rounded-r bg-gray-100"
                      >
                        +
                      </button>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="ml-6 text-red-500 hover:text-red-700 flex items-center"
                      >
                        <FiTrash2 className="mr-1" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t pt-6">
              <div className="flex justify-between items-center mb-6">
                <button 
                  onClick={clearCart}
                  className="text-red-500 hover:text-red-700"
                >
                  Clear Cart
                </button>
                <div className="text-right">
                  <p className="text-gray-600">Subtotal</p>
                  <p className="text-2xl font-bold">₹{cartTotal.toFixed(2)}</p>
                </div>
              </div>
              <button
                onClick={handleCheckout}
                className="block w-full py-3 bg-amber-500 text-white text-center rounded hover:bg-amber-600 font-medium"
              >
                {isAuthenticated ? 'Proceed to Checkout' : 'Login to Checkout'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartPage;