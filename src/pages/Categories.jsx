import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';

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

const Categories = () => {
  const { addToCart } = useCart();

  // Product data with images
  const allProducts = [
    // Papads & Fryums
    { id: 1, name: "Ragi/Nachni/Nagli Papad | Finger Millet Papad", price: "₹180", weight: "500g", category: "Papads & Fryums", image: ragiPapad },
    { id: 2, name: "Dadar Papad (Millet Papad)", price: "₹160", weight: "500g", category: "Papads & Fryums", image: dadarPapad },
    { id: 3, name: "Rice/Tandul/Chawal Papad | Homemade Khichiya Papad", price: "₹150", weight: "500g", category: "Papads & Fryums", image: ricePapad },
    { id: 4, name: "Ragi/Nachani/Nagali Chips", price: "₹200", weight: "400g", category: "Papads & Fryums", image: ragiChips },
    { id: 5, name: "UDID/URAD PAPAD", price: "₹170", weight: "500g", category: "Papads & Fryums", image: udidPapad },
    { id: 6, name: "Kurdai and Color Kurdai COMBO", price: "₹220", weight: "450g", category: "Papads & Fryums", image: kurdaiCombo },
    { id: 7, name: "RAGI PONGA (Nalli) | Nachani Finger Pipes Fryums", price: "₹190", weight: "400g", category: "Papads & Fryums", image: ragiPonga },
    { id: 8, name: "CHIKNI Papad | Millet Papad", price: "₹165", weight: "500g", category: "Papads & Fryums", image: chikniPapad },
    { id: 9, name: "KURDAI / KURDAYA (Wheat-GAHU)", price: "₹175", weight: "500g", category: "Papads & Fryums", image: kurdaiWheat },
    { id: 10, name: "MOONG PAPAD", price: "₹185", weight: "500g", category: "Papads & Fryums", image: moongPapad },
    { id: 11, name: "Tukda Papad Mix", price: "₹155", weight: "450g", category: "Papads & Fryums", image: tukdaPapadMix },
    { id: 12, name: "Ragi/Nachani/Nagali KATRAN", price: "₹195", weight: "400g", category: "Papads & Fryums", image: ragiKatran },
    { id: 13, name: "Bajra Chips | Crunchy Bajra Wafers Papad", price: "₹210", weight: "400g", category: "Papads & Fryums", image: bajraChips },
    { id: 14, name: "Gahu Tandul Papad", price: "₹160", weight: "500g", category: "Papads & Fryums", image: gahuTandulPapad },
    { id: 15, name: "Jowar/Jwari Papad (Sorghum Papad)", price: "₹170", weight: "500g", category: "Papads & Fryums", image: jowarPapad },
    { id: 16, name: "Color Kurdai/Kurdaya (Wheat)", price: "₹180", weight: "450g", category: "Papads & Fryums", image: colorKurdai },
    { id: 17, name: "Gahu (CHIKHACHA) Papad", price: "₹165", weight: "500g", category: "Papads & Fryums", image: gahuChikhachaPapad },
    { id: 18, name: "Tukda Kurdai Mix (Kurdai Bhaji Special)", price: "₹200", weight: "450g", category: "Papads & Fryums", image: tukdaKurdaiMix },
    
    // Vermicelli
    { id: 19, name: "Haat Shevaya | Handmade Wheat Vermicelli", price: "₹120", weight: "500g", category: "Vermicelli", image: haatShevaya },
    { id: 20, name: "Machine Gahu Shevaya | Machine-made Wheat Vermicelli", price: "₹100", weight: "500g", category: "Vermicelli", image: machineShevaya },
    { id: 21, name: "Vaati Shevaya | Homemade Vaati Vermicelli", price: "₹130", weight: "500g", category: "Vermicelli", image: vaatiShevaya },
    { id: 22, name: "PAAT Shevaya | Handmade Wheat Vermicelli", price: "₹125", weight: "500g", category: "Vermicelli", image: paatShevaya },
    
    // Upwas Specials
    { id: 23, name: "Batata Sabudana Chakali (Upwas Special CHAKRI)", price: "₹140", weight: "400g", category: "Upwas Specials", image: sabudanaChakali },
    { id: 24, name: "Sabudana (PANYA) Papad (Upwas Special)", price: "₹130", weight: "400g", category: "Upwas Specials", image: sabudanaPapad },
    { id: 25, name: "Batata Sabudana Chakali COMBO - Red Chilli and Green Chilli", price: "₹160", weight: "450g", category: "Upwas Specials", image: sabudanaChakaliCombo },
    { id: 26, name: "GREEN CHILLI SABUDANA PAPAD", price: "₹135", weight: "400g", category: "Upwas Specials", image: greenChilliSabudana },
    { id: 27, name: "RED CHILLI SABUDANA PAPAD", price: "₹135", weight: "400g", category: "Upwas Specials", image: redChilliSabudana },
    { id: 28, name: "BATATA Wafers (Potato Chips)", price: "₹110", weight: "300g", category: "Upwas Specials", image: batataWafers },
    { id: 29, name: "Batata Kis (Potato Slices) Ready to Fry", price: "₹115", weight: "350g", category: "Upwas Specials", image: batataKis },
    { id: 30, name: "Red Chilli Batata Sabudana Sticks", price: "₹125", weight: "400g", category: "Upwas Specials", image: redChilliSticks },
    { id: 31, name: "Green Chilli Batata Sabudana Sticks", price: "₹125", weight: "400g", category: "Upwas Specials", image: greenChilliSticks },
    { id: 32, name: "Tukda Batata Sabudana Chakali (Upwas Special Broken Chakali)", price: "₹120", weight: "400g", category: "Upwas Specials", image: tukdaChakali },
    { id: 33, name: "Aaloo (Batata Sev) (Potato Sev - Ready to Fry)", price: "₹105", weight: "300g", category: "Upwas Specials", image: batataSev },
    { id: 34, name: "Rajgira Lahya | Rajgira Puff | Puffed Amaranth", price: "₹95", weight: "250g", category: "Upwas Specials", image: rajgiraLahya }
  ];

  const handleAddToCart = (product) => {
    const productToAdd = {
      id: product.id,
      name: product.name,
      price: parseInt(product.price.replace('₹', '')),
      weight: product.weight,
      category: product.category,
      image: product.image,
      quantity: 1
    };

    addToCart(productToAdd);
  };

  return (
    <div className="min-h-screen bg-[#FFFBEB]">
      <Navbar />
      
      <main className="pt-28 pb-20">
        {/* Header Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              All Products
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Explore our complete collection of 34 authentic Maharashtrian delicacies, 
              meticulously prepared using time-honored recipes and premium ingredients
            </p>
            <div className="w-32 h-1 bg-amber-500 mx-auto mt-8 rounded-full"></div>
          </motion.div>
        </div>

        {/* Products Grid - All products mixed */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {allProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col"
              >
                {/* Product Image */}
                <div className="h-48 bg-amber-50 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                
                {/* Product Content */}
                <div className="p-4 flex-1 flex flex-col">
                  {/* Category Badge */}
                  <div className="mb-2">
                    <span className="inline-block bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full font-medium">
                      {product.category}
                    </span>
                  </div>
                  
                  {/* Product Name */}
                  <h3 className="font-semibold text-gray-800 mb-3 text-sm leading-tight flex-1">
                    {product.name}
                  </h3>
                  
                  {/* Product Details */}
                  <div className="mt-auto space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500 font-medium">Weight:</span>
                      <span className="text-xs text-gray-700">{product.weight}</span>
                    </div>
                    
                    <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                      <span className="text-xs text-gray-500 font-medium">Price:</span>
                      <span className="text-lg font-bold text-amber-600">{product.price}</span>
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <div className="mt-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAddToCart(product)}
                      className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 px-4 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      Add to Cart
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Value Proposition Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-20"
        >
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-sm p-12 border border-amber-100">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Why Choose Sangam Swad?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center mx-auto mb-4 border border-amber-100">
                  <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-3">Traditional Recipes</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Authentic family recipes preserved and perfected through generations of culinary expertise
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center mx-auto mb-4 border border-amber-100">
                  <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-3">Natural Ingredients</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Carefully selected natural ingredients, free from artificial preservatives and additives
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center mx-auto mb-4 border border-amber-100">
                  <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-3">Quality Assured</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Every product undergoes strict quality checks to ensure premium quality and freshness
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default Categories;