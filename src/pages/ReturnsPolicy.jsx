import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';

const ReturnsPolicy = ({ language = 'english' }) => {
  const navigate = useNavigate();
  const policies = {
    english: {
      title: "Return and Exchange Policy",
      intro: "At Sangam Swad, we strive to deliver every product with utmost care and love. However, we understand that, on rare occasions, due to unforeseen circumstances, a product may reach you in a damaged or spoiled condition.",
      offer: "If such a situation arises (and the item is not a fresh food product), we would be happy to offer:",
      options: [
        "A full refund of the product value, or",
        "A replacement product, as per your preference."
      ],
      process: "To help us assist you better, we kindly request you to:",
      steps: [
        "Contact our customer support within 24 hours of receiving the order.",
        "Share a video of the parcel before opening, clearly showing the issue.",
        "Once verified, your refund will be processed within 7 working days."
      ],
      note: "We hope you understand that, since most of our offerings are fresh homemade food products, we are unable to accept returns. Also, order cancellations are possible only if made before the product is prepared and dispatched.",
      closing: "We truly value your support and thank you for being a part of the Sangam Swad family."
    },
    
  };

   const policy = policies[language];

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Header with back button */}
      <div className="bg-amber-600 py-6 px-4 shadow-md">
        <div className="max-w-6xl mx-auto flex items-center">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center text-white hover:text-amber-100 transition-colors"
          >
            <FiArrowLeft className="mr-2" />
            <span>
              {language === 'english' && 'Back to Home'}
              {language === 'hindi' && 'होम पर वापस जाएं'}
              {language === 'marathi' && 'मुख्यपृष्ठावर परत जा'}
            </span>
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Policy card */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-amber-100">
          {/* Card header */}
          <div className="bg-amber-500 p-6">
            <h1 className="text-3xl font-bold text-white text-center">
              {policy.title}
            </h1>
          </div>

          {/* Card body */}
          <div className="p-8 space-y-8">
            {/* Intro */}
            <div className="flex items-start">
              <div className="bg-amber-100 p-3 rounded-full mr-4 flex-shrink-0">
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-gray-700 text-lg">{policy.intro}</p>
            </div>

            {/* Offer section */}
            <div className="bg-amber-50 p-6 rounded-lg border-l-4 border-amber-400">
              <h2 className="text-xl font-semibold text-amber-800 mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {policy.offer}
              </h2>
              <ul className="space-y-3 pl-2">
                {policy.options.map((option, index) => (
                  <li key={index} className="flex items-start">
                    <span className="inline-block bg-amber-200 text-amber-800 rounded-full p-1 mr-3">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </span>
                    <span className="text-gray-700">{option}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Process section */}
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                <svg className="w-5 h-5 mr-2 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                {policy.process}
              </h2>
              <ol className="space-y-4 pl-2">
                {policy.steps.map((step, index) => (
                  <li key={index} className="flex">
                    <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-amber-100 text-amber-800 font-bold mr-4 flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-gray-700 mt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Important note */}
            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-400">
              <div className="flex items-start">
                <svg className="w-6 h-6 text-red-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div>
                  <h3 className="text-lg font-semibold text-red-800 mb-2">
                    {language === 'english' && "Important Notice"}
                    {language === 'hindi' && "महत्वपूर्ण सूचना"}
                    {language === 'marathi' && "महत्त्वाची सूचना"}
                  </h3>
                  <p className="text-red-700">{policy.note}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card footer */}
          <div className="bg-gray-50 px-8 py-6 border-t border-gray-200">
            <p className="text-center text-gray-600">
              {policy.closing}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReturnsPolicy;
