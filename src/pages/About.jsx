import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';

const About = ({ language = 'english' }) => {
  const navigate = useNavigate();
  const stories = {
    english: [
      "Our story begins not in a store, but in the <span class='font-bold text-amber-700'>heart of our home</span> - our <span class='italic text-amber-600'>mother's kitchen</span>. Since childhood, we've grown up watching our mother lovingly prepare <span class='font-medium text-amber-800'>papads, kurdai, chaklis</span>, and other traditional snacks. These weren't just food items - they were <span class='italic'>memories, traditions</span>, and a piece of home shared with our relatives and loved ones.",
      "In 2023, the <span class='font-bold'>Patil Parivar</span> decided to take the first step towards sharing this love beyond the family. We started a <span class='italic'>small offline business</span>, offering our homemade treats to a few customers locally - <span class='text-amber-700'>humble beginnings, but with immense love</span>. That dream gave birth to <span class='font-bold text-amber-800'>Sangam Swad</span> - our online platform that carries the <span class='italic'>taste, tradition, and touch</span> of our mother's kitchen to every corner of the country.",
      "Even today, each product is made with the same <span class='font-medium text-amber-700'>care, purity, and warmth</span> that she taught us. When you open a <span class='font-bold'>Sangam Swad</span> packet, you're not just tasting food - you're tasting our <span class='italic'>family's story</span>, our <span class='text-amber-600 font-medium'>mother's love</span>, and the <span class='italic'>timeless flavor of home</span>."
    ],
    // marathi: [
    //   "आमची गोष्ट सुरू झाली आमच्या <span class='font-bold text-amber-700'>घरापासून</span> — <span class='italic text-amber-600'>आईच्या स्वयंपाकघरातून</span>, जिथे प्रत्येक पदार्थात तिचं <span class='font-medium'>प्रेम आणि आपुलकी</span> भरलेली असायची. लहानपणापासून आम्ही आईच्या हातून बनलेले <span class='font-bold'>पापड, कुरडया, चकल्या</span>, आणि इतर घरगुती पदार्थ चवीनं खात आलो आहोत. ही चव म्हणजे केवळ खवय्यांची गोष्ट नव्हती — ती <span class='italic'>आठवणींचा आणि घरपणाचा</span> भाग होती, जी आमच्या नातेवाईकांपर्यंत पोहोचत होती.",
    //   "<span class='font-bold text-amber-800'>२०२३</span> साली, <span class='font-bold'>पाटील परिवाराने</span> निर्णय घेतला — ही <span class='italic'>घरगुती चव</span> आता अधिक लोकांपर्यंत पोहोचवायची. आम्ही एक <span class='italic'>छोटासा offline व्यवसाय</span> सुरू केला, स्थानिक ग्राहकांसाठी. आणि याच संकल्पातून जन्म झाला <span class='font-bold text-amber-700'>Sangam Swad</span> या online platform चा — एक असा ब्रँड जो आमच्या <span class='italic'>आईच्या चवेला, प्रेमाला</span>, आणि <span class='font-medium'>परंपरेला</span> भारतभर पोहोचवतो.",
    //   "आजही प्रत्येक <span class='font-bold'>पापड, प्रत्येक कुरडई</span> तीच <span class='text-amber-700'>शुद्धता</span>, तीच <span class='italic'>पारंपरिक पद्धत</span> आणि आईचं तेच <span class='font-medium text-amber-600'>प्रेम</span> घेऊन तयार केलं जातं. <span class='font-bold'>Ramseva</span> चं उत्पादन म्हणजे केवळ खाणं नाही — ती आमच्या <span class='italic'>कुटुंबाची एक कथा</span> आहे."
    // ],
    // hindi: [
    //   "हमारी शुरुआत किसी <span class='italic'>फैक्टरी</span> से नहीं, बल्कि <span class='font-bold text-amber-700'>माँ की रसोई</span> से हुई — जहाँ हर पकवान में उनका <span class='italic'>प्यार और अनुभव</span> समाया होता था। बचपन से हमने माँ के हाथों से बने <span class='font-bold'>पापड़, कुरडई, चकली</span> और पारंपरिक चीज़ों का स्वाद चखा। ये सिर्फ <span class='italic'>स्वाद</span> नहीं थे — ये हमारी <span class='font-medium'>यादें</span> थीं, हमारी <span class='text-amber-600'>पहचान</span> और हमारे <span class='italic'>घर का हिस्सा</span> थीं।",
    //   "साल <span class='font-bold text-amber-800'>2023</span> में, <span class='font-bold'>पाटिल परिवार</span> ने एक निर्णय लिया — इस <span class='italic'>स्वाद</span> को और लोगों तक पहुँचाना है। हमने एक <span class='italic'>छोटा-सा ऑफलाइन बिज़नेस</span> शुरू किया, अपने ही इलाके में। इसी सोच से जन्म हुआ <span class='font-bold text-amber-700'>Ramseva</span> का — एक ऑनलाइन प्लेटफॉर्म, जो <span class='italic'>माँ के हाथों का स्वाद</span> और <span class='font-medium'>घर की सादगी</span> अब देशभर के लोगों तक पहुँचाता है।",
    //   "आज भी हम हर प्रोडक्ट को उसी <span class='text-amber-700'>सच्चाई</span>, उसी <span class='font-medium'>शुद्धता</span> और उसी <span class='italic'>प्यार</span> से बनाते हैं जैसे हमारी माँ बनाती थीं। <span class='font-bold'>Ramseva</span> का हर पैक एक <span class='italic'>कहानी</span> कहता है — <span class='font-medium'>परिवार की, माँ की</span>, और <span class='text-amber-600'>घर की</span>।"
    // ]
  };

  const currentStory = stories[language] || stories.english;

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Header with back button */}
      <div className="bg-amber-600 py-4 px-4 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center text-white hover:text-amber-100 transition-colors"
          >
            <FiArrowLeft className="mr-2" />
            <span className="font-medium">
              {language === 'english' && 'Back'}
              {/* {language === 'hindi' && 'वापस'}
              {language === 'marathi' && 'मागे'} */}
            </span>
          </button>
        </div>
      </div>

      {/* Main container */}
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden my-8">
        {/* Decorative header */}
        <div className="bg-amber-500 p-8 text-center">
          <h1 className="text-3xl font-bold text-white">
            {language === 'english' && "Our Story"}
            {/* {language === 'hindi' && "हमारी कहानी"}
            {language === 'marathi' && "आमची गोष्ट"} */}
          </h1>
          <p className="mt-2 text-amber-100">
            {language === 'english' && "From the Patil Parivar Kitchen to Every Indian Home – Now Through Sangam Swad"}
            {/* {language === 'hindi' && "पाटिल परिवार की रसोई से भारत के हर घर तक – अब Ramseva के ज़रिए"}
            {language === 'marathi' && "पाटील परिवाराच्या घरगुती चवेला आता नवे रूप – Ramseva"} */}
          </p>
        </div>

        {/* Content with highlighted text */}
        <div className="p-8">
          <div className="max-w-2xl mx-auto space-y-12">
            {currentStory.map((para, index) => (
              <div 
                key={index} 
                className={`relative ${index % 2 === 0 ? 'text-left' : 'text-right'}`}
              >
                <div className={`absolute ${index % 2 === 0 ? '-left-8' : '-right-8'} top-0 h-full w-1 bg-amber-200`}></div>
                <p 
                  className={`text-lg leading-relaxed ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}
                  dangerouslySetInnerHTML={{ __html: para }}
                />
                <div className={`absolute ${index % 2 === 0 ? '-left-10' : '-right-10'} top-4 h-6 w-6 rounded-full bg-amber-400 flex items-center justify-center`}>
                  <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer signature */}
        <div className="bg-amber-50 p-8 text-center border-t border-amber-100">
          <p className="text-amber-600">
            {language === 'english' && "With love and tradition,"}
            {language === 'hindi' && "प्यार और परंपरा के साथ,"}
            {language === 'marathi' && "प्रेम आणि परंपरेसह,"}
          </p>
          <p className="text-2xl font-serif text-amber-800 mt-2">
            Patil Parivar
          </p>
          <p className="text-amber-700 mt-1">
            {language === 'english' && "Est. 2023"}
            {language === 'hindi' && "स्थापना २०२३"}
            {language === 'marathi' && "स्थापना २०२३"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;