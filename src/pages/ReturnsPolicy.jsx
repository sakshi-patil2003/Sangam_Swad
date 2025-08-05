import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';

const ReturnsPolicy = ({ language = 'english' }) => {
  const navigate = useNavigate();
  const policies = {
    english: {
      title: "Return and Exchange Policy",
      intro: "At Remseva, we strive to deliver every product with utmost care and love. However, we understand that, on rare occasions, due to unforeseen circumstances, a product may reach you in a damaged or spoiled condition.",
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
      closing: "We truly value your support and thank you for being a part of the Remseva family."
    },
    hindi: {
      title: "वापसी और विनिमय नीति",
      intro: "रेम्सेवा में, हम हर उत्पाद को पूरी देखभाल और प्यार के साथ वितरित करने का प्रयास करते हैं। हालाँकि, हम समझते हैं कि कभी-कभी अप्रत्याशित परिस्थितियों के कारण कोई उत्पाद आप तक क्षतिग्रस्त या खराब स्थिति में पहुँच सकता है।",
      offer: "यदि ऐसी स्थिति उत्पन्न होती है (और उत्पाद ताजा खाद्य उत्पाद नहीं है), तो हम खुशी से पेशकश करेंगे:",
      options: [
        "उत्पाद मूल्य की पूर्ण वापसी, या",
        "आपकी पसंद के अनुसार प्रतिस्थापन उत्पाद।"
      ],
      process: "हमारी सहायता के लिए, हम आपसे निवेदन करते हैं:",
      steps: [
        "ऑर्डर प्राप्ति के 24 घंटे के भीतर हमारे ग्राहक सहायता से संपर्क करें।",
        "पार्सल खोलने से पहले समस्या को स्पष्ट रूप से दिखाते हुए एक वीडियो साझा करें।",
        "सत्यापित होने के बाद, आपकी वापसी 7 कार्य दिवसों के भीतर संसाधित की जाएगी।"
      ],
      note: "हमें आशा है कि आप समझेंगे कि, चूंकि हमारे अधिकांश उत्पाद ताजा घर का बना खाद्य उत्पाद हैं, हम वापसी स्वीकार नहीं कर सकते। साथ ही, ऑर्डर रद्द केवल तभी संभव है जब उत्पाद तैयार और भेजा नहीं गया हो।",
      closing: "हम आपके समर्थन को सचमुच महत्व देते हैं और रेम्सेवा परिवार का हिस्सा बनने के लिए धन्यवाद देते हैं।"
    },
    marathi: {
      title: "रिटर्न आणि एक्सचेंज पॉलिसी",
      intro: "रेम्सेवा मध्ये, आम्ही प्रत्येक उत्पाद काळजी आणि प्रेमाने वितरित करण्याचा प्रयत्न करतो. तथापि, आम्हाला समजते की क्वचित प्रसंगी, अनपेक्षित परिस्थितीमुळे, उत्पाद तुमच्याकडे खराब किंवा क्षतिग्रस्त स्थितीत पोहोचू शकते.",
      offer: "अशी परिस्थिती निर्माण झाल्यास (आणि उत्पाद ताजे खाद्यपदार्थ नसल्यास), आम्ही तुम्हाला पुढील गोष्टी देऊ इच्छितो:",
      options: [
        "उत्पादाच्या मूल्याची पूर्ण परतफेड, किंवा",
        "तुमच्या पसंतीनुसार बदली उत्पाद."
      ],
      process: "आम्हाला मदत करण्यासाठी, आम्ही तुमच्याकडे नम्र विनंती करतो:",
      steps: [
        "ऑर्डर मिळाल्यानंतर 24 तासांच्या आत आमच्या ग्राहक सेवेशी संपर्क साधा.",
        "समस्येचे स्पष्टपणे दर्शविणारा पार्सल उघडण्यापूर्वीचा व्हिडिओ शेअर करा.",
        "पडताळणी झाल्यानंतर, तुमची परतफेड 7 कामकाजाच्या दिवसांत प्रक्रिया केली जाईल."
      ],
      note: "आम्हाला आशा आहे की तुम्ही समजून घ्याल की, आमची बहुतेक ऑफर ताजे घरगुती खाद्यपदार्थ असल्यामुळे, आम्ही रिटर्न स्वीकारू शकत नाही. तसेच, ऑर्डर रद्द केवळ तेव्हाच शक्य आहे जेव्हा उत्पाद तयार आणि पाठवले गेले नसेल.",
      closing: "आम्ही तुमच्या पाठबळाची खरोखर कदर करतो आणि रेम्सेवा कुटुंबाचा भाग असल्याबद्दल धन्यवाद देतो."
    }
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
