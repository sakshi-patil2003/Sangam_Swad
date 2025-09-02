import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          items: cartItems,
          total: cartTotal,
          deliveryAddress: user.address
        })
      });

      if (response.ok) {
        clearCart();
        navigate('/order-success');
      }
    } catch (error) {
      console.error('Checkout failed:', error);
    }
    setLoading(false);
  };

  return (
    <div className="container mx-auto py-8 px-4">
      {/* Checkout form */}
      <button 
        onClick={handleCheckout}
        disabled={loading || cartItems.length === 0}
        className="w-full py-3 bg-amber-500 text-white rounded disabled:opacity-50"
      >
        {loading ? 'Processing...' : 'Place Order'}
      </button>
    </div>
  );
};

export default Checkout;