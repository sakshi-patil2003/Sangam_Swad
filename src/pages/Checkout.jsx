import React from 'react';
import { useCart } from '../context/CartContext';
import { FiCheckCircle } from 'react-icons/fi';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();

  const handleCheckout = () => {
    // In a real app, you would process payment here
    alert('Order placed successfully!');
    clearCart();
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow mb-6">
              <h2 className="text-xl font-bold mb-4">Shipping Information</h2>
              {/* Form would go here */}
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  className="w-full p-3 border rounded"
                />
                <input 
                  type="text" 
                  placeholder="Address" 
                  className="w-full p-3 border rounded"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    placeholder="City" 
                    className="p-3 border rounded"
                  />
                  <input 
                    type="text" 
                    placeholder="Postal Code" 
                    className="p-3 border rounded"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-bold mb-4">Payment Method</h2>
              {/* Payment options would go here */}
              <div className="space-y-3">
                <label className="flex items-center space-x-3">
                  <input type="radio" name="payment" className="h-5 w-5" />
                  <span>Credit Card</span>
                </label>
                <label className="flex items-center space-x-3">
                  <input type="radio" name="payment" className="h-5 w-5" />
                  <span>PayPal</span>
                </label>
                <label className="flex items-center space-x-3">
                  <input type="radio" name="payment" className="h-5 w-5" />
                  <span>Cash on Delivery</span>
                </label>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white p-6 rounded-lg shadow sticky top-4">
              <h2 className="text-xl font-bold mb-4">Order Summary</h2>
              <div className="divide-y">
                {cartItems.map(item => (
                  <div key={item.id} className="py-3 flex justify-between">
                    <div>
                      <p>{item.name}</p>
                      <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <p>₹{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 mt-4">
                <div className="flex justify-between font-bold text-lg mb-4">
                  <span>Total:</span>
                  <span>₹{cartTotal.toFixed(2)}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full py-3 bg-amber-500 text-white rounded hover:bg-amber-600 flex items-center justify-center"
                >
                  <FiCheckCircle className="mr-2" /> Place Order
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;