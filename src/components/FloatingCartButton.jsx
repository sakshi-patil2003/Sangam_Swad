import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { FiShoppingBag } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const FloatingCartButton = () => {
  const { cartCount } = useCart();

  return (
    <Link 
      to="/cart"
      className="fixed right-6 bottom-6 z-40 bg-amber-500 text-white p-4 rounded-full shadow-xl hover:bg-amber-600 transition-colors"
    >
      <FiShoppingBag size={24} />
      {cartCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-amber-700 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
          {cartCount}
        </span>
      )}
    </Link>
  );
};

export default FloatingCartButton;