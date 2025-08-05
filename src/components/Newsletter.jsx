import React, { useState } from 'react'; // Add this import
import { FiMail, FiSend } from 'react-icons/fi';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Subscribed with:', email);
    setIsSubscribed(true);
    setEmail('');
    setTimeout(() => setIsSubscribed(false), 3000);
  };

  return (
    <section className="bg-gradient-to-r from-amber-50 to-amber-100 py-16 px-4">
      <div className="max-w-4xl mx-auto rounded-2xl bg-white shadow-xl overflow-hidden">
        <div className="md:flex">
          {/* Visual Section */}
          <div className="md:w-2/5 bg-amber-600 p-8 flex items-center justify-center">
            <div className="text-center text-white">
              <FiMail className="mx-auto h-12 w-12 mb-4" />
              <h3 className="text-xl font-bold mb-2">Stay Updated</h3>
              <p className="text-amber-100">Get exclusive offers and traditional recipes</p>
            </div>
          </div>
          
          {/* Form Section */}
          <div className="md:w-3/5 p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Join Our Newsletter</h2>
            <p className="text-gray-600 mb-6">
              Subscribe to receive updates on new products, special offers, and traditional cooking tips.
            </p>
            
            {isSubscribed ? (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                Thank you for subscribing! Check your email for confirmation.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                <div className="flex-grow">
                  <label htmlFor="email" className="sr-only">Email address</label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Your email address"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center justify-center px-6 py-3 border border-transparent rounded-lg shadow-sm text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-colors"
                >
                  <FiSend className="mr-2" />
                  Subscribe
                </button>
              </form>
            )}
            
            <p className="text-xs text-gray-500 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;