import React from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, 1);
    // You can show a success message here if needed
  };

  return (
    <div className="border rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
      <img 
        src={product.image} 
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-medium text-lg mb-2">{product.name}</h3>
        <p className="text-gray-600 mb-2">{product.description}</p>
        <p className="text-amber-600 font-bold mb-4">₹{product.price}</p>
        <button
          onClick={handleAddToCart}
          className="w-full py-2 bg-amber-500 text-white rounded hover:bg-amber-600"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;