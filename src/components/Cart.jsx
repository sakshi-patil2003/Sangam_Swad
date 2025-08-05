import React from 'react';
import { useCart } from '../context/CartContext';
import { FiShoppingCart, FiX, FiTrash2 } from 'react-icons/fi';

const Cart = ({ onClose }) => {
  const { cartItems, removeFromCart, cartTotal, cartCount } = useCart();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
      <div className="bg-white w-full max-w-md h-full overflow-y-auto">
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold">
            <FiShoppingCart className="inline mr-2" />
            Cart ({cartCount})
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FiX size={24} />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="p-8 text-center">
            <p>Your cart is empty</p>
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
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-amber-600">₹{item.price} × {item.quantity}</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-400 hover:text-red-500 p-2"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              ))}
            </div>
            <div className="p-4 border-t">
              <div className="flex justify-between font-bold text-lg mb-4">
                <span>Total:</span>
                <span>₹{cartTotal.toFixed(2)}</span>
              </div>
              <button className="w-full py-3 bg-amber-500 text-white rounded hover:bg-amber-600">
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;