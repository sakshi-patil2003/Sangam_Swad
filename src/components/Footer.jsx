import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">Sangam Swad</h3>
            <p className="text-gray-400">Bringing authentic Indian traditional foods to your doorstep with love and tradition.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white">Home</Link></li>
              <li><Link to="/shop" className="text-gray-400 hover:text-white">Shop</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white">About</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white">Contact</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-bold mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li><Link to="/faq" className="text-gray-400 hover:text-white">FAQs</Link></li>
              {/* <li><Link to="/shipping-policy" className="text-gray-400 hover:text-white">Shipping Policy</Link></li> */}
              <li><Link to="/return-policy" className="text-gray-400 hover:text-white">Return Policy</Link></li>
              {/* <li><Link to="/privacy-policy" className="text-gray-400 hover:text-white">Privacy Policy</Link></li> */}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact Us</h4>
            <address className="text-gray-400 not-italic">
              <p>At/Post - Gadkhamb</p>
              <p>Tal - Amalaner, Dist - Jalgaon</p>
              <p className="mt-2">Email: info@gmail.com</p>
              <p>Phone: +91 7020604281</p>
            </address>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Sangam Swad. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;