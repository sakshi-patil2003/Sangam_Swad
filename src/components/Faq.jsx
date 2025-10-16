import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      question: "What makes Sangam Swad products special?",
      answer: "Our products are made using traditional family recipes passed down through generations. We use 100% natural ingredients without any preservatives or artificial additives, ensuring authentic taste and quality."
    },
    {
      question: "How do I place an order?",
      answer: "You can place orders directly through our website, by calling our customer service number, or by messaging us on WhatsApp. We accept various payment methods including UPI, net banking, and cash on delivery."
    },
    {
      question: "What is your delivery timeline?",
      answer: "We process orders within 24 hours and deliver within 2-5 business days depending on your location. For urgent orders, please contact us directly for expedited shipping options."
    },
    {
      question: "Do you offer free delivery?",
      answer: "Yes, we offer free delivery on all orders above ₹500. For orders below ₹500, a nominal delivery charge of ₹50 applies."
    },
    {
      question: "How should I store your products?",
      answer: "Store all products in a cool, dry place away from direct sunlight. Papads and fryums should be stored in airtight containers to maintain crispiness. Vermicelli should be kept in sealed packages."
    },
    {
      question: "Are your products suitable for fasting?",
      answer: "Yes, we have a special 'Upwas Specials' category that includes products specifically made for fasting days. These are prepared according to traditional fasting guidelines using permitted ingredients."
    },
    {
      question: "Do you use any preservatives in your products?",
      answer: "No, all our products are 100% natural and free from preservatives, artificial colors, and chemical additives. We believe in providing pure, traditional food as it was meant to be."
    },
    {
      question: "Can I customize my order?",
      answer: "Yes, we offer customization for bulk orders and special occasions. Please contact us directly to discuss your specific requirements and we'll be happy to assist you."
    },
    {
      question: "What is your return policy?",
      answer: "We take utmost care in packaging and quality checks. However, if you receive a damaged or defective product, please contact us within 24 hours of delivery with photos for a replacement or refund."
    },
    {
      question: "Do you supply to restaurants or businesses?",
      answer: "Yes, we supply to restaurants, hotels, and retail businesses. We offer special wholesale pricing for bulk orders. Please contact us for partnership opportunities and pricing details."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="pt-28 pb-20">
        {/* Header Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-serif">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Find answers to common questions about our products, ordering process, 
              delivery, and more
            </p>
            <div className="w-32 h-1 bg-amber-500 mx-auto mt-8 rounded-full"></div>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden"
          >
            <div className="p-8">
              <div className="space-y-4">
                {faqData.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="border border-gray-200 rounded-xl hover:shadow-md transition-all duration-300"
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-opacity-50 rounded-xl"
                    >
                      <h3 className="text-lg font-semibold text-gray-900 pr-4">
                        {faq.question}
                      </h3>
                      <motion.div
                        animate={{ rotate: openIndex === index ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex-shrink-0 w-6 h-6 flex items-center justify-center"
                      >
                        <svg 
                          className="w-5 h-5 text-amber-600" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={2} 
                            d="M19 9l-7 7-7-7" 
                          />
                        </svg>
                      </motion.div>
                    </button>
                    
                    <AnimatePresence>
                      {openIndex === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-5">
                            <div className="w-12 h-1 bg-amber-400 rounded-full mb-4"></div>
                            <p className="text-gray-700 leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Additional Help Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 text-center"
          >
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-sm p-12 border border-amber-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 font-serif">
                Still Have Questions?
              </h2>
              <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
                Can't find the answer you're looking for? Please don't hesitate to 
                reach out to our friendly team.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center mx-auto mb-4 border border-amber-100">
                    <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Call Us</h3>
                  <p className="text-gray-600 text-sm">+91 7020604281</p>
                  <p className="text-gray-500 text-xs">Mon-Sun: 9AM - 6PM</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center mx-auto mb-4 border border-amber-100">
                    <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Email Us</h3>
                  <p className="text-gray-600 text-sm">info@sangamswad.com</p>
                  <p className="text-gray-500 text-xs">24/7 Support</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center mx-auto mb-4 border border-amber-100">
                    <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">WhatsApp</h3>
                  <p className="text-gray-600 text-sm">+91 7020604281</p>
                  <p className="text-gray-500 text-xs">Quick Responses</p>
                </div>
              </div>
              
              <div className="mt-8">
                <button className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 transform hover:-translate-y-1 shadow-md">
                  Contact Us Now
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

    </div>
  );
};

export default FAQ;