import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import Newsletter from '../components/Newsletter';
import Testimonials from '../components/Testimonials';
import { FiChevronRight, FiShoppingBag, FiPlus, FiMinus } from 'react-icons/fi';

// Complete Product Data
const products = {
  papads: {
    traditional: [
      {
        id: 1,
        name: "Ragi/Nachni/Nagli Papad",
        description: "Finger Millet Papad | Traditional Recipe",
        price: 120,
        weight: "500g",
        image: "/products/ragi-papad.jpg",
        isBestSeller: true
      },
      {
        id: 2,
        name: "Dadar Papad",
        description: "Millet Papad | Authentic Taste",
        price: 110,
        weight: "500g",
        image: "/products/dadar-papad.jpg"
      },
      {
        id: 3,
        name: "Rice/Tandul/Chawal Papad",
        description: "Homemade Khichiya Papad",
        price: 115,
        weight: "500g",
        image: "/products/rice-papad.jpg"
      }
    ],
    chips: [
      {
        id: 4,
        name: "Ragi/Nachani/Nagali Chips",
        description: "Ready to Fry | 500g Pack",
        price: 130,
        weight: "500g",
        image: "/products/ragi-chips.jpg"
      },
      {
        id: 12,
        name: "Ragi/Nachani/Nagali Katran",
        description: "Ready to Fry Rectangle Chips",
        price: 140,
        weight: "500g",
        image: "/products/ragi-katran.jpg"
      },
      {
        id: 13,
        name: "Bajra Chips",
        description: "Crunchy Bajra Wafers Papad",
        price: 135,
        weight: "500g",
        image: "/products/bajra-chips.jpg"
      }
    ],
    special: [
      {
        id: 5,
        name: "Udid/Urad Papad",
        description: "Traditional Black Gram Papad",
        price: 125,
        weight: "500g",
        image: "/products/udid-papad.jpg"
      },
      {
        id: 6,
        name: "Kurdai and Color Kurdai COMBO",
        description: "Ready to Fry | Wheat Based",
        price: 140,
        weight: "500g",
        image: "/products/kurdai-combo.jpg",
        isNew: true
      },
      {
        id: 7,
        name: "Ragi Ponga (Nalli)",
        description: "Nachani Finger Pipes Fryums",
        price: 135,
        weight: "500g",
        image: "/products/ragi-ponga.jpg"
      }
    ]
  },
  vermicelli: {
    handmade: [
      {
        id: 20,
        name: "Haat Shevaya",
        description: "Handmade Wheat Vermicelli | 500g",
        price: 150,
        weight: "500g",
        image: "/products/haat-shevaya.jpg",
        isBestSeller: true
      },
      {
        id: 22,
        name: "Vaati Shevaya",
        description: "Homemade Vaati Vermicelli",
        price: 160,
        weight: "500g",
        image: "/products/vaati-shevaya.jpg"
      },
      {
        id: 23,
        name: "Paat Shevaya",
        description: "Handmade Wheat Vermicelli | 500g",
        price: 155,
        weight: "500g",
        image: "/products/paat-shevaya.jpg"
      }
    ],
    machine: [
      {
        id: 21,
        name: "Machine Gahu Shevaya",
        description: "Machine-made Wheat Vermicelli",
        price: 140,
        weight: "500g",
        image: "/products/machine-shevaya.jpg"
      }
    ]
  },
  upwas: {
    sabudana: [
      {
        id: 24,
        name: "Batata Sabudana Chakali",
        description: "Upwas Special CHAKRI",
        price: 145,
        weight: "500g",
        image: "/products/sabudana-chakali.jpg",
        isNew: true
      },
      {
        id: 25,
        name: "Sabudana (Panya) Papad",
        description: "Upwas Special | Tapioca Pearls",
        price: 135,
        weight: "500g",
        image: "/products/sabudana-papad.jpg"
      }
    ],
    potato: [
      {
        id: 29,
        name: "Batata Wafers",
        description: "Potato Chips | Ready to Fry",
        price: 120,
        weight: "500g",
        image: "/products/batata-wafers.jpg"
      },
      {
        id: 30,
        name: "Batata Kis",
        description: "Potato Slices | Ready to Fry",
        price: 125,
        weight: "500g",
        image: "/products/batata-kis.jpg"
      }
    ],
    special: [
      {
        id: 35,
        name: "Rajgira Lahya",
        description: "Rajgira Puff | Puffed Amaranth",
        price: 180,
        weight: "500g",
        image: "/products/rajgira-lahya.jpg"
      }
    ]
  }
};

// Featured products selection
const featuredProducts = [
  products.papads.traditional[0], 
  products.papads.special[1],
  products.vermicelli.handmade[0],
  products.upwas.sabudana[0],
  products.upwas.potato[0],
  products.papads.traditional[2],
  products.vermicelli.handmade[2],
  products.upwas.special[0]
];

const Home = () => {
  const [expandedCategories, setExpandedCategories] = React.useState({
    papads: true,
    vermicelli: false,
    upwas: false
  });

  const toggleCategory = (category) => {
    setExpandedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center transform scale-105"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-amber-900/70 to-amber-800/40"></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight"
          >
            Authentic <span className="text-amber-300">Maharashtrian</span> Traditional Foods
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-amber-100 mb-8 max-w-2xl mx-auto"
          >
            Handcrafted with generations-old recipes, packed with love
          </motion.p>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-full font-semibold text-lg flex items-center gap-2 mx-auto transition-colors"
          >
            Shop Now <FiChevronRight className="mt-0.5" />
          </motion.button>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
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
              className="text-amber-700 max-w-2xl mx-auto"
            >
              Discover authentic flavors organized by categories
            </motion.p>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="w-24 h-1 bg-amber-400 mx-auto mt-4"
            ></motion.div>
          </div>
          
          {/* Papads Category */}
          <div className="mb-12 bg-white rounded-xl shadow-md overflow-hidden">
            <motion.button
              onClick={() => toggleCategory('papads')}
              className="w-full flex justify-between items-center p-6 text-left"
              whileHover={{ backgroundColor: 'rgba(253, 230, 138, 0.2)' }}
            >
              <h3 className="text-2xl font-serif font-bold text-amber-900">
                Papads & Fryums Collection
              </h3>
              {expandedCategories.papads ? (
                <FiMinus className="text-amber-600 text-xl" />
              ) : (
                <FiPlus className="text-amber-600 text-xl" />
              )}
            </motion.button>
            
            <motion.div
              initial={false}
              animate={{
                height: expandedCategories.papads ? 'auto' : 0,
                opacity: expandedCategories.papads ? 1 : 0
              }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-6">
                {/* Traditional Papads Subcategory */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-amber-800 mb-4 border-b pb-2 border-amber-100">
                    Traditional Papads
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.papads.traditional.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Chips Subcategory */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-amber-800 mb-4 border-b pb-2 border-amber-100">
                    Chips & Wafers
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.papads.chips.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Special Papads Subcategory */}
                <div>
                  <h4 className="text-lg font-semibold text-amber-800 mb-4 border-b pb-2 border-amber-100">
                    Special Varieties
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.papads.special.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Vermicelli Category */}
          <div className="mb-12 bg-white rounded-xl shadow-md overflow-hidden">
            <motion.button
              onClick={() => toggleCategory('vermicelli')}
              className="w-full flex justify-between items-center p-6 text-left"
              whileHover={{ backgroundColor: 'rgba(253, 230, 138, 0.2)' }}
            >
              <h3 className="text-2xl font-serif font-bold text-amber-900">
                Vermicelli (Sevaiya) Collection
              </h3>
              {expandedCategories.vermicelli ? (
                <FiMinus className="text-amber-600 text-xl" />
              ) : (
                <FiPlus className="text-amber-600 text-xl" />
              )}
            </motion.button>
            
            <motion.div
              initial={false}
              animate={{
                height: expandedCategories.vermicelli ? 'auto' : 0,
                opacity: expandedCategories.vermicelli ? 1 : 0
              }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-6">
                {/* Handmade Vermicelli Subcategory */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-amber-800 mb-4 border-b pb-2 border-amber-100">
                    Handmade Vermicelli
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.vermicelli.handmade.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Machine-made Vermicelli Subcategory */}
                <div>
                  <h4 className="text-lg font-semibold text-amber-800 mb-4 border-b pb-2 border-amber-100">
                    Machine-made Vermicelli
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.vermicelli.machine.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Upwas Category */}
          <div className="mb-12 bg-white rounded-xl shadow-md overflow-hidden">
            <motion.button
              onClick={() => toggleCategory('upwas')}
              className="w-full flex justify-between items-center p-6 text-left"
              whileHover={{ backgroundColor: 'rgba(253, 230, 138, 0.2)' }}
            >
              <h3 className="text-2xl font-serif font-bold text-amber-900">
                Upwas Specials Collection
              </h3>
              {expandedCategories.upwas ? (
                <FiMinus className="text-amber-600 text-xl" />
              ) : (
                <FiPlus className="text-amber-600 text-xl" />
              )}
            </motion.button>
            
            <motion.div
              initial={false}
              animate={{
                height: expandedCategories.upwas ? 'auto' : 0,
                opacity: expandedCategories.upwas ? 1 : 0
              }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-6">
                {/* Sabudana Specials Subcategory */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-amber-800 mb-4 border-b pb-2 border-amber-100">
                    Sabudana Specials
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.upwas.sabudana.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Potato Specials Subcategory */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-amber-800 mb-4 border-b pb-2 border-amber-100">
                    Potato Specials
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.upwas.potato.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Other Fasting Specials Subcategory */}
                <div>
                  <h4 className="text-lg font-semibold text-amber-800 mb-4 border-b pb-2 border-amber-100">
                    Other Fasting Specials
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.upwas.special.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-center mb-16"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-900">
                Customer Favorites
              </h2>
              <p className="text-amber-700 mt-2">Most loved products this season</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 md:mt-0 px-6 py-2.5 border border-amber-500 text-amber-600 rounded-full hover:bg-amber-50 transition-colors"
            >
              View All Products
            </motion.button>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Floating Cart Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed right-6 bottom-6 z-30 bg-amber-600 text-white p-4 rounded-full shadow-xl flex items-center justify-center"
      >
        <FiShoppingBag className="text-xl" />
        <span className="absolute -top-1 -right-1 bg-amber-800 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
          0
        </span>
      </motion.button>

      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Home;