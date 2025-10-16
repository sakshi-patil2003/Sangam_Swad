import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FiChevronRight, FiShoppingBag, FiChevronLeft, FiChevronRight as RightIcon, FiStar, FiMessageSquare } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

// Import slider images
import slider1 from '../assets/slider-1.jpg';
import slider2 from '../assets/slider-2.jpg';
import slider3 from '../assets/slider-3.jpeg';
import slider4 from '../assets/slider-4.jpg';
import slider5 from '../assets/slider-5.jpg';

// Import partner images
import partner1 from '../assets/partner1.jpeg';
import partner2 from '../assets/partner2.jpeg';
import partner3 from '../assets/partner3.jpeg';
import partner4 from '../assets/partner4.jpeg';
import partner5 from '../assets/partner5.jpeg';
import partner6 from '../assets/partner6.jpeg';
import partner7 from '../assets/partner1.jpeg';
import partner8 from '../assets/partner2.jpeg';

// Import product images - Papads & Fryums
import ragiPapad from '../assets/products/ragi-papad.jpg';
import dadarPapad from '../assets/products/dadar-papad.jpg';
import ricePapad from '../assets/products/rice-papad.jpg';
import ragiChips from '../assets/products/ragi-chips.jpg';
import udidPapad from '../assets/products/udid-papad.jpg';
import kurdaiCombo from '../assets/products/kurdai-combo.jpg';
import ragiPonga from '../assets/products/ragi-ponga.jpg';
import chikniPapad from '../assets/products/chikni-papad.jpg';
import kurdaiWheat from '../assets/products/kurdai-wheat.jpg';
import moongPapad from '../assets/products/moong-papad.jpg';
import tukdaPapadMix from '../assets/products/tukda-papad-mix.jpg';
import ragiKatran from '../assets/products/ragi-katran.jpg';
import bajraChips from '../assets/products/bajra-chips.jpg';
import gahuTandulPapad from '../assets/products/gahu-tandul-papad.jpg';
import jowarPapad from '../assets/products/jowar-papad.jpg';
import colorKurdai from '../assets/products/color-kurdai.jpg';
import gahuChikhachaPapad from '../assets/products/gahu-chikhacha-papad.jpg';
import tukdaKurdaiMix from '../assets/products/tukda-kurdai-mix.jpg';

// Import product images - Vermicelli
import haatShevaya from '../assets/products/haat-shevaya.jpg';
import machineShevaya from '../assets/products/haat-shevaya.jpg';
import vaatiShevaya from '../assets/products/haat-shevaya.jpg';
import paatShevaya from '../assets/products/haat-shevaya.jpg';

// Import product images - Upwas Specials
import sabudanaChakali from '../assets/products/batata-sabudana-chakali.jpg';
import sabudanaPapad from '../assets/products/sabudana-papad.jpg';
import greenChilliSabudana from '../assets/products/sabudana-papad.jpg';
import redChilliSabudana from '../assets/products/sabudana-papad.jpg';
import sabudanaChakaliCombo from '../assets/products/sabudana-papad.jpg';
import batataWafers from '../assets/products/sabudana-papad.jpg';
import batataKis from '../assets/products/sabudana-papad.jpg';
import batataSev from '../assets/products/sabudana-papad.jpg';
import redChilliSticks from '../assets/products/sabudana-papad.jpg';
import greenChilliSticks from '../assets/products/sabudana-papad.jpg';
import tukdaChakali from '../assets/products/sabudana-papad.jpg';
import rajgiraLahya from '../assets/products/sabudana-papad.jpg';

// Complete Product Data with imported images
const products = {
  papads: [
    {
      id: 1,
      name: "Ragi/Nachni/Nagli Papad",
      description: "Finger Millet Papad | Traditional Recipe",
      price: 180,
      weight: "500g",
      image: ragiPapad,
      isBestSeller: true
    },
    {
      id: 2,
      name: "Dadar Papad",
      description: "Millet Papad | Authentic Taste",
      price: 160,
      weight: "500g",
      image: dadarPapad
    },
    {
      id: 3,
      name: "Rice/Tandul/Chawal Papad",
      description: "Homemade Khichiya Papad",
      price: 150,
      weight: "500g",
      image: ricePapad
    },
    {
      id: 4,
      name: "Ragi/Nachani/Nagali Chips",
      description: "Ready to Fry | 400g Pack",
      price: 200,
      weight: "400g",
      image: ragiChips
    },
    {
      id: 5,
      name: "UDID/URAD PAPAD",
      description: "Traditional Black Gram Papad",
      price: 170,
      weight: "500g",
      image: udidPapad
    },
    {
      id: 6,
      name: "Kurdai and Color Kurdai COMBO",
      description: "Ready to Fry | Wheat Based",
      price: 220,
      weight: "450g",
      image: kurdaiCombo,
      isNew: true
    },
    {
      id: 7,
      name: "RAGI PONGA (Nalli)",
      description: "Nachani Finger Pipes Fryums | Ready to Fry",
      price: 190,
      weight: "400g",
      image: ragiPonga
    },
    {
      id: 8,
      name: "CHIKNI Papad",
      description: "Millet Papad | Smooth Texture",
      price: 165,
      weight: "500g",
      image: chikniPapad
    },
    {
      id: 9,
      name: "KURDAI / KURDAYA (Wheat-GAHU)",
      description: "Traditional Wheat Snacks",
      price: 175,
      weight: "500g",
      image: kurdaiWheat
    },
    {
      id: 10,
      name: "MOONG PAPAD",
      description: "Green Gram Papad | Healthy Snack",
      price: 185,
      weight: "500g",
      image: moongPapad
    },
    {
      id: 11,
      name: "Tukda Papad Mix",
      description: "Mixed Papad Pieces",
      price: 155,
      weight: "450g",
      image: tukdaPapadMix
    },
    {
      id: 12,
      name: "Ragi/Nachani/Nagali KATRAN",
      description: "Ready to Fry Rectangle Chips",
      price: 195,
      weight: "400g",
      image: ragiKatran
    },
    {
      id: 13,
      name: "Bajra Chips",
      description: "Crunchy Bajra Wafers Papad | Pearl Millet Snack",
      price: 210,
      weight: "400g",
      image: bajraChips
    },
    {
      id: 14,
      name: "Gahu Tandul Papad",
      description: "Wheat & Rice Blend Papad",
      price: 160,
      weight: "500g",
      image: gahuTandulPapad
    },
    {
      id: 15,
      name: "Jowar/Jwari Papad",
      description: "Sorghum Papad | Traditional Recipe",
      price: 170,
      weight: "500g",
      image: jowarPapad
    },
    {
      id: 16,
      name: "Color Kurdai/Kurdaya (Wheat)",
      description: "Colorful Wheat Snacks",
      price: 180,
      weight: "450g",
      image: colorKurdai
    },
    {
      id: 17,
      name: "Gahu (CHIKHACHA) Papad",
      description: "Wheat Crispy Papad",
      price: 165,
      weight: "500g",
      image: gahuChikhachaPapad
    },
    {
      id: 18,
      name: "Tukda Kurdai Mix",
      description: "Kurdai Bhaji Special Mix",
      price: 200,
      weight: "450g",
      image: tukdaKurdaiMix
    }
  ],
  vermicelli: [
    {
      id: 19,
      name: "Haat Shevaya",
      description: "Handmade Wheat Vermicelli | 500g",
      price: 120,
      weight: "500g",
      image: haatShevaya,
      isBestSeller: true
    },
    {
      id: 20,
      name: "Machine Gahu Shevaya",
      description: "Machine-made Wheat Vermicelli",
      price: 100,
      weight: "500g",
      image: machineShevaya
    },
    {
      id: 21,
      name: "Vaati Shevaya",
      description: "Homemade Vaati Vermicelli",
      price: 130,
      weight: "500g",
      image: vaatiShevaya
    },
    {
      id: 22,
      name: "PAAT Shevaya",
      description: "Handmade Wheat Vermicelli | 500g",
      price: 125,
      weight: "500g",
      image: paatShevaya
    }
  ],
  upwas: [
    {
      id: 23,
      name: "Batata Sabudana Chakali",
      description: "Upwas Special CHAKRI",
      price: 140,
      weight: "400g",
      image: sabudanaChakali,
      isNew: true
    },
    {
      id: 24,
      name: "Sabudana (Panya) Papad",
      description: "Upwas Special | Tapioca Pearls",
      price: 130,
      weight: "400g",
      image: sabudanaPapad
    },
    {
      id: 25,
      name: "Batata Sabudana Chakali COMBO",
      description: "Red & Green Chilli | Ready to Fry",
      price: 160,
      weight: "450g",
      image: sabudanaChakaliCombo
    },
    {
      id: 26,
      name: "GREEN CHILLI SABUDANA PAPAD",
      description: "Spicy Green Chilli Flavor",
      price: 135,
      weight: "400g",
      image: greenChilliSabudana
    },
    {
      id: 27,
      name: "RED CHILLI SABUDANA PAPAD",
      description: "Spicy Red Chilli Flavor",
      price: 135,
      weight: "400g",
      image: redChilliSabudana
    },
    {
      id: 28,
      name: "BATATA Wafers",
      description: "Potato Chips | Ready to Fry",
      price: 110,
      weight: "300g",
      image: batataWafers
    },
    {
      id: 29,
      name: "Batata Kis",
      description: "Potato Slices | Ready to Fry",
      price: 115,
      weight: "350g",
      image: batataKis
    },
    {
      id: 30,
      name: "Red Chilli Batata Sabudana Sticks",
      description: "Spicy Red Chilli Sticks | Ready to Fry",
      price: 125,
      weight: "400g",
      image: redChilliSticks
    },
    {
      id: 31,
      name: "Green Chilli Batata Sabudana Sticks",
      description: "Spicy Green Chilli Sticks | Ready to Fry",
      price: 125,
      weight: "400g",
      image: greenChilliSticks
    },
    {
      id: 32,
      name: "Tukda Batata Sabudana Chakali",
      description: "Upwas Special Broken Chakali",
      price: 120,
      weight: "400g",
      image: tukdaChakali
    },
    {
      id: 33,
      name: "Aaloo (Batata Sev)",
      description: "Potato Sev | Ready to Fry",
      price: 105,
      weight: "300g",
      image: batataSev
    },
    {
      id: 34,
      name: "Rajgira Lahya",
      description: "Rajgira Puff | Puffed Amaranth",
      price: 95,
      weight: "250g",
      image: rajgiraLahya
    }
  ]
};

// Featured products selection
const featuredProducts = [
  products.papads[0], 
  products.papads[5],
  products.vermicelli[0],
  products.upwas[0],
  products.upwas[5],
  products.papads[9],
  products.vermicelli[3],
  products.upwas[8]
];

// Image Slider Data - Using imported images
const sliderImages = [
  {
    id: 1,
    image: slider1,
    title: "Traditional Maharashtrian Papads",
    description: "Handcrafted with authentic recipes passed down through generations"
  },
  {
    id: 2,
    image: slider2,
    title: "Fresh Vermicelli Collection",
    description: "Perfect for traditional meals and festive occasions"
  },
  {
    id: 3,
    image: slider3,
    title: "Upwas Specials",
    description: "Delicious fasting foods made with love and tradition"
  },
  {
    id: 4,
    image: slider4,
    title: "Crunchy Snacks & Fryums",
    description: "Ready to fry and enjoy with your meals"
  },
  {
    id: 5,
    image: slider5,
    title: "Authentic Homemade Taste",
    description: "Experience the real flavor of Maharashtra"
  }
];

// Partners Data - Carousel layout
const partnersData = [
  {
    id: 1,
    name: "SURI HOTELS",
    image: partner1,
    category: "Hotel Prem"
  },
  {
    id: 2,
    name: "BANAS RESORT",
    image: partner2,
    category: "Hotel Shivsagar"
  },
  {
    id: 3,
    name: "PATIL & CO",
    image: partner3,
    category: "Hotel Rajyog"
  },
  {
    id: 4,
    name: "OIL SPICE",
    image: partner4,
    category: "Hotel Niwant"
  },
  {
    id: 5,
    name: "SPICE HOUSE",
    image: partner5,
    category: "Hotel Kuber"
  },
  {
    id: 6,
    name: "TRADITIONAL FOODS",
    image: partner6,
    category: "Hotel Nilkanth"
  },
  {
    id: 7,
    name: "ROYAL KITCHEN",
    image: partner7,
    category: "Hotel ABC"
  },
  {
    id: 8,
    name: "GOURMET DELIGHT",
    image: partner8,
    category: "Hotel XYZ"
  }
];

// Testimonials Data
const testimonialsData = [
  {
    id: 1,
    name: "Rajesh Patil",
    comment: "Best quality vermicelli I've ever had. Perfect for traditional meals and festivals. My family loves the handmade texture and authentic taste.",
    location: "Mumbai",
    rating: 5
  },
  {
    id: 2,
    name: "Anita Deshpande",
    comment: "Their upwas specials are a blessing during fasting days. Fresh and delicious! The sabudana papad is our family favorite during festivals.",
    location: "Nagpur",
    rating: 5
  },
  {
    id: 3,
    name: "Suresh Nair",
    comment: "Excellent packaging and quick delivery. The products are fresh and taste exactly like traditional Maharashtrian homemade snacks. Will order again!",
    location: "Bangalore",
    rating: 5
  },
  {
    id: 4,
    name: "Priya Sharma",
    comment: "The authentic taste reminds me of my grandmother's cooking. Absolutely love their papads! The quality is exceptional.",
    location: "Pune",
    rating: 5
  },
  {
    id: 5,
    name: "Vikram Rao",
    comment: "Authentic flavors that take me back to my childhood. The quality is consistent and the prices are very reasonable.",
    location: "Hyderabad",
    rating: 5
  },
  {
    id: 6,
    name: "Meera Joshi",
    comment: "The ragi papads are incredibly healthy and tasty. Perfect for evening snacks. My kids love them and I feel good about giving them nutritious snacks.",
    location: "Kolhapur",
    rating: 5
  }
];

// Partners Carousel Component - Updated with square category at bottom
const PartnersSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 4; // Show 4 items at a time

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex + itemsPerView >= partnersData.length ? 0 : prevIndex + itemsPerView
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex - itemsPerView < 0 ? partnersData.length - itemsPerView : prevIndex - itemsPerView
    );
  };

  const visiblePartners = partnersData.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <section className="py-2 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-serif font-bold text-amber-900 mb-4"
          >
            Our Happy Partners
          </motion.h2>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-6 bg-white border border-amber-200 rounded-full p-3 shadow-lg hover:bg-amber-50 transition-all duration-300 z-10"
          >
            <FiChevronLeft className="w-6 h-6 text-amber-600" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-6 bg-white border border-amber-200 rounded-full p-3 shadow-lg hover:bg-amber-50 transition-all duration-300 z-10"
          >
            <FiChevronRight className="w-6 h-6 text-amber-600" />
          </button>


{/* Partners Grid - Single Row */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {visiblePartners.map((partner) => (
    <motion.div
      key={partner.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative overflow-visible shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
    >
      {/* Background Image - Increased height */}
      <div className="relative h-80 overflow-hidden">
        <img 
          src={partner.image} 
          alt={partner.name}
          className="w-full h-full object-cover transition-all duration-500"
        />
        
        {/* Gradient Overlay - Always visible */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        {/* Light Gray Overlay on Hover */}
        <div className="absolute inset-0 bg-gray-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Square Category Box - Half on image half outside with dynamic size */}
      <div className="absolute -bottom-4 w-full flex justify-center">
        <div className={`bg-amber-500 text-center shadow-lg px-3 py-2 ${
          partner.category.length > 12 ? 'text-sm' : 
          partner.category.length > 8 ? 'text-base' : 'text-lg'
        }`}>
          <h3 className="font-bold text-white whitespace-nowrap">
            {partner.category}
          </h3>
        </div>
      </div>
    </motion.div>
  ))}
</div>
 
          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: Math.ceil(partnersData.length / itemsPerView) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index * itemsPerView)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === Math.floor(currentIndex / itemsPerView) 
                    ? 'bg-amber-500 scale-125' 
                    : 'bg-amber-300 hover:bg-amber-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Review Form Component
const ReviewForm = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    rating: 5,
    comment: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ name: '', location: '', rating: 5, comment: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl p-6 w-full max-w-md"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-serif font-bold text-amber-900">Share Your Experience</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            &times;
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="Enter your name"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Your Location</label>
            <input
              type="text"
              required
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="Enter your city"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Your Rating</label>
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFormData({ ...formData, rating: star })}
                  className="text-2xl"
                >
                  {star <= formData.rating ? (
                    <span className="text-amber-500">⭐</span>
                  ) : (
                    <span className="text-gray-300">⭐</span>
                  )}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Your Review</label>
            <textarea
              required
              value={formData.comment}
              onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
              rows="4"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="Share your experience with our products..."
            />
          </div>
          
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors font-semibold"
            >
              Submit Review
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

// Scrolling Testimonials Component
const ScrollingTestimonials = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [isReviewFormOpen, setIsReviewFormOpen] = useState(false);
  const [testimonials, setTestimonials] = useState(testimonialsData);

  // Duplicate testimonials for seamless scrolling
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

  const handleSubmitReview = (reviewData) => {
    const newTestimonial = {
      id: testimonials.length + 1,
      ...reviewData
    };
    setTestimonials(prev => [newTestimonial, ...prev]);
  };

  return (
    <>
      <section className="py-4 bg-gradient-to-br from-amber-50 to-orange-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-serif font-bold text-amber-900 mb-4"
            >
              Voices of Delight
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-amber-700 max-w-2xl mx-auto text-lg mb-8"
            >
              Hear what our happy customers have to say about our authentic Maharashtrian products
            </motion.p>
            
            {/* Give Review Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setIsReviewFormOpen(true)}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-full font-semibold flex items-center gap-2 mx-auto transition-all duration-300 shadow-lg"
            >
              <FiMessageSquare className="w-4 h-4" />
              Share Your Experience
            </motion.button>
          </div>

          {/* Scrolling Testimonials Container */}
          <div 
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="overflow-hidden">
              <motion.div
                className="flex gap-6"
                animate={{ 
                  x: [0, -1980] 
                }}
                transition={{
                  x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 60,
                    ease: "linear",
                  }
                }}
                style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
              >
                {duplicatedTestimonials.map((testimonial, index) => (
                  <motion.div
                    key={`${testimonial.id}-${index}`}
                    className="flex-shrink-0 w-80 bg-white rounded-xl shadow-lg p-6 border border-amber-100"
                    whileHover={{ scale: 1.02, y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Rating Stars */}
                    <div className="flex items-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={`text-lg ${i < testimonial.rating ? 'text-amber-500' : 'text-gray-300'}`}>
                          ⭐
                        </span>
                      ))}
                    </div>
                    
                    {/* Comment */}
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed italic">
                      "{testimonial.comment}"
                    </p>
                    
                    {/* Customer Info */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-amber-900">{testimonial.name}</p>
                        <p className="text-gray-500 text-xs">{testimonial.location}</p>
                      </div>
                      <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                        <span className="text-amber-600 font-bold text-sm">
                          {testimonial.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Gradient Overlays */}
            <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-amber-50 to-transparent z-10"></div>
            <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-amber-50 to-transparent z-10"></div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {[1, 2, 3].map((dot) => (
              <div
                key={dot}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  dot === 2 ? 'bg-amber-500' : 'bg-amber-300'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Review Form Modal */}
      <ReviewForm 
        isOpen={isReviewFormOpen}
        onClose={() => setIsReviewFormOpen(false)}
        onSubmit={handleSubmitReview}
      />
    </>
  );
};

// Updated ConsistentProductCard Component with actual images
const ConsistentProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      weight: product.weight,
      quantity: 1
    });
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg overflow-hidden border border-amber-100 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -5 }}
    >
      {/* Product Image - Now using actual imported images */}
      <div className="relative h-48 overflow-hidden bg-amber-50 flex-shrink-0">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.isBestSeller && (
            <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
              Out Of Stock
            </span>
          )}
          {product.isNew && (
            <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
              Out of Stock
            </span>
          )}
        </div>
      </div>

      {/* Product Content */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-bold text-amber-900 text-lg mb-2 line-clamp-2 min-h-[3.5rem] leading-tight">
          {product.name}
        </h3>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2 min-h-[2.5rem] leading-relaxed">
          {product.description}
        </p>
        
        <p className="text-amber-700 font-medium text-sm mb-3">
          {product.weight}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-amber-100">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-amber-600">₹{product.price}</span>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors whitespace-nowrap"
          >
            <FiShoppingBag className="w-4 h-4" />
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

const Home = () => {
  const [activeCategory, setActiveCategory] = React.useState('papads');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto slide functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Simple grid rendering without complex centering logic
  const renderProductsGrid = (productsArray) => {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {productsArray.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex justify-center"
          >
            <div className="w-full max-w-xs">
              <ConsistentProductCard product={product} />
            </div>
          </motion.div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Image Slider Section */}
      <section className="relative h-[70vh] overflow-hidden bg-gray-100">
        <div className="relative w-full h-full">
          {sliderImages.map((slide, index) => (
            <motion.div
              key={slide.id}
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: index === currentSlide ? 1 : 0,
                scale: index === currentSlide ? 1 : 1.1
              }}
              transition={{ duration: 0.8 }}
              className={`absolute inset-0 w-full h-full ${
                index === currentSlide ? 'block' : 'hidden'
              }`}
            >
              {/* Background Image - Using imported image directly */}
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40" />
              
              {/* Content */}
              <div className="relative z-10 flex items-center justify-center h-full">
                <div className="text-center text-white px-6 max-w-4xl">
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-4xl md:text-6xl font-bold mb-4 font-serif"
                  >
                    {slide.title}
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-xl md:text-2xl mb-8 text-amber-100"
                  >
                    {slide.description}
                  </motion.p>
                  
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm z-20"
        >
          <FiChevronLeft className="w-6 h-6" />
        </button>
        
        <button
          onClick={nextSlide}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm z-20"
        >
          <RightIcon className="w-6 h-6" />
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
          {sliderImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              onMouseEnter={() => setIsAutoPlaying(false)}
              onMouseLeave={() => setIsAutoPlaying(true)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-amber-500 scale-125' 
                  : 'bg-white/60 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Categories Section with Tabs */}
      <section className="py-4 bg-amber-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-serif font-bold text-amber-900 mb-4"
            >
              Explore Our Collections
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-amber-700 max-w-2xl mx-auto text-lg"
            >
              Discover authentic Maharashtrian flavors carefully organized for your convenience
            </motion.p>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="w-24 h-1 bg-amber-400 mx-auto mt-4"
            ></motion.div>
          </div>
          
          {/* Tab Navigation */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-full p-2 shadow-lg border border-amber-200">
              <div className="flex space-x-2">
                <button
                  onClick={() => setActiveCategory('papads')}
                  className={`px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 ${
                    activeCategory === 'papads'
                      ? 'bg-amber-500 text-white shadow-md'
                      : 'text-amber-700 hover:bg-amber-100'
                  }`}
                >
                  Papads & Fryums
                </button>
                <button
                  onClick={() => setActiveCategory('vermicelli')}
                  className={`px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 ${
                    activeCategory === 'vermicelli'
                      ? 'bg-amber-500 text-white shadow-md'
                      : 'text-amber-700 hover:bg-amber-100'
                  }`}
                >
                  Vermicelli
                </button>
                <button
                  onClick={() => setActiveCategory('upwas')}
                  className={`px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 ${
                    activeCategory === 'upwas'
                      ? 'bg-amber-500 text-white shadow-md'
                      : 'text-amber-700 hover:bg-amber-100'
                  }`}
                >
                  Upwas Specials
                </button>
              </div>
            </div>
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-8 border-b border-amber-100 bg-gradient-to-r from-amber-50 to-amber-100">
              <h3 className="text-3xl font-serif font-bold text-amber-900 text-center mb-2">
                {activeCategory === 'papads' && 'Papads & Fryums Collection'}
                {activeCategory === 'vermicelli' && 'Vermicelli (Sevaiya) Collection'}
                {activeCategory === 'upwas' && 'Upwas Specials Collection'}
              </h3>
              <p className="text-amber-700 text-center text-lg">
                {activeCategory === 'papads' && 'Traditional crispy snacks perfect for every meal'}
                {activeCategory === 'vermicelli' && 'Handmade and machine-made wheat vermicelli for authentic taste'}
                {activeCategory === 'upwas' && 'Special fasting foods made with devotion and tradition'}
              </p>
            </div>

            <div className="p-8">
              {/* Show all products for the active category in one clean grid */}
              {activeCategory === 'papads' && renderProductsGrid(products.papads)}
              {activeCategory === 'vermicelli' && renderProductsGrid(products.vermicelli)}
              {activeCategory === 'upwas' && renderProductsGrid(products.upwas)}
            </div>
          </div>
        </div>
      </section>

      {/* Partners Carousel Section */}
      <PartnersSection />

      {/* Scrolling Testimonials */}
      <ScrollingTestimonials />

      <Footer />
    </div>
  );
};

export default Home;