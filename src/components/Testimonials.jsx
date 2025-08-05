import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageSquare, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai",
    comment: "The Ragi Papads transported me back to my childhood! The authentic taste and perfect crispness is unmatched. My family finishes a pack in just two days - we can't get enough!",
    rating: 5,
    image: "/images/testimonials/priya.jpg"
  },
  {
    id: 2,
    name: "Rajesh Patil",
    location: "Pune",
    comment: "As someone who's particular about traditional foods, I can confidently say Ramseva's Masala Papads are the real deal. The spice blend is exactly like my mother used to make. Ordered 5kg for our family gatherings!",
    rating: 5,
    image: "/images/testimonials/rajesh.jpg"
  },
  {
    id: 3,
    name: "Ananya Deshpande",
    location: "Bangalore",
    comment: "The Sabudana Papads have become our fasting staple. They're so light yet flavorful, and the quality is consistently excellent. My husband who usually avoids fasting foods actually looks forward to them!",
    rating: 4,
    image: "/images/testimonials/ananya.jpg"
  },
  {
    id: 4,
    name: "Vikram Joshi",
    location: "Delhi",
    comment: "Being away from Maharashtra, I'd given up on finding authentic kurdai. Ramseva proved me wrong! The texture and taste is perfect with chai. My Delhi friends are now hooked too!",
    rating: 5,
    image: "/images/testimonials/vikram.jpg"
  },
  {
    id: 5,
    name: "Meera Iyer",
    location: "Chennai",
    comment: "The delivery arrived faster than expected, and the packaging was so thoughtful. The vermicelli makes the best shevai - doesn't turn mushy like store-bought ones. Will order again!",
    rating: 4,
    image: "/images/testimonials/meera.jpg"
  },
  {
    id: 6,
    name: "Aditya Kapoor",
    location: "Hyderabad",
    comment: "I ordered the sampler pack to try different products. Each one exceeded expectations! Special mention to the chaklis - perfectly crunchy and not oily at all. Already reordered 3 times!",
    rating: 5,
    image: "/images/testimonials/aditya.jpg"
  }
];
const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState('right');
  const constraintsRef = useRef(null);

  const nextTestimonial = () => {
    setDirection('right');
    setCurrentIndex((prev) => 
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setDirection('left');
    setCurrentIndex((prev) => 
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  }
  return (
    <section className="py-20 bg-amber-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-900 mb-4">
            Voices of Delight
          </h2>
          <p className="text-amber-700 max-w-2xl mx-auto">
            Hear what our community says about these traditional treasures
          </p>
          <div className="w-24 h-1 bg-amber-400 mx-auto mt-4"></div>
        </div>

        <div className="relative">
          <button 
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md hover:bg-amber-50 transition-colors"
          >
            <FiChevronLeft className="text-amber-600 text-xl" />
          </button>

          <div className="overflow-hidden px-12">
            <motion.div
              ref={constraintsRef}
              className="flex"
            >
              <AnimatePresence custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  initial={{ 
                    x: direction === 'right' ? '100%' : '-100%',
                    opacity: 0 
                  }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ 
                    x: direction === 'right' ? '-100%' : '100%',
                    opacity: 0 
                  }}
                  transition={{ duration: 0.5 }}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="bg-white p-8 rounded-xl shadow-md mx-auto max-w-md">
                    <div className="flex items-start mb-6">
                      <div className="flex-shrink-0 mr-4">
                        <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-amber-100">
                          <img 
                            src={testimonials[currentIndex].image} 
                            alt={testimonials[currentIndex].name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex mb-1">
                          {[...Array(5)].map((_, i) => (
                            <svg
                              key={i}
                              className={`w-5 h-5 ${i < testimonials[currentIndex].rating ? 'text-amber-400' : 'text-gray-300'}`}
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <h4 className="text-lg font-semibold text-amber-900">
                          {testimonials[currentIndex].name}
                        </h4>
                        <p className="text-sm text-amber-600">
                          {testimonials[currentIndex].location}
                        </p>
                      </div>
                    </div>
                    
                    <div className="relative">
                      <FiMessageSquare className="absolute -top-6 left-0 text-amber-200 text-4xl" />
                      <p className="text-gray-700 italic pl-8">
                        "{testimonials[currentIndex].comment}"
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          <button 
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md hover:bg-amber-50 transition-colors"
          >
            <FiChevronRight className="text-amber-600 text-xl" />
          </button>
        </div>

        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 'right' : 'left');
                setCurrentIndex(index);
              }}
              className={`w-3 h-3 rounded-full ${index === currentIndex ? 'bg-amber-600' : 'bg-amber-200'}`}
            />
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="px-8 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-full font-medium flex items-center gap-2 mx-auto transition-colors">
            Share Your Experience
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
