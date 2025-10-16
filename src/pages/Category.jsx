import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';

// Categories Data with all your products
const categories = {
  "papads-fryums": {
    id: "papads-fryums",
    name: "Papads & Fryums",
    description: "Traditional crispy snacks perfect for every meal",
    subcategories: [
      {
        id: "millet-papads",
        name: "Millet Papads",
        products: [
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
            id: 14,
            name: "Chikni Papad",
            description: "Millet Papad | Smooth Texture",
            price: 120,
            weight: "500g",
            image: "/products/chikni-papad.jpg"
          },
          {
            id: 9,
            name: "Jowar/Jwari Papad",
            description: "Sorghum Papad | Traditional Recipe",
            price: 130,
            weight: "500g",
            image: "/products/jowar-papad.jpg"
          }
        ]
      },
      {
        id: "rice-wheat-papads",
        name: "Rice & Wheat Papads",
        products: [
          {
            id: 3,
            name: "Rice/Tandul/Chawal Papad",
            description: "Homemade Khichiya Papad",
            price: 115,
            weight: "500g",
            image: "/products/rice-papad.jpg"
          },
          {
            id: 8,
            name: "Gahu Tandul Papad",
            description: "Wheat & Rice Blend Papad",
            price: 125,
            weight: "500g",
            image: "/products/gahu-tandul-papad.jpg"
          },
          {
            id: 10,
            name: "Gahu (CHIKHACHA) Papad",
            description: "Wheat Crispy Papad",
            price: 120,
            weight: "500g",
            image: "/products/gahu-chikhacha-papad.jpg"
          },
          {
            id: 5,
            name: "Udid/Urad Papad",
            description: "Traditional Black Gram Papad",
            price: 125,
            weight: "500g",
            image: "/products/udid-papad.jpg"
          },
          {
            id: 11,
            name: "Moong Papad",
            description: "Green Gram Papad | Healthy Snack",
            price: 135,
            weight: "500g",
            image: "/products/moong-papad.jpg"
          }
        ]
      },
      {
        id: "chips-wafers",
        name: "Chips & Wafers",
        products: [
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
        ]
      },
      {
        id: "kurdai-special",
        name: "Kurdai Special",
        products: [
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
            id: 15,
            name: "Kurdai/Kurdaya (Wheat-GAHU)",
            description: "Traditional Wheat Snacks",
            price: 130,
            weight: "500g",
            image: "/products/kurdai-wheat.jpg"
          },
          {
            id: 16,
            name: "Color Kurdai/Kurdaya (Wheat)",
            description: "Colorful Wheat Snacks",
            price: 145,
            weight: "500g",
            image: "/products/color-kurdai.jpg"
          },
          {
            id: 18,
            name: "Tukda Kurdai Mix",
            description: "Kurdai Bhaji Special Mix",
            price: 125,
            weight: "500g",
            image: "/products/tukda-kurdai-mix.jpg"
          }
        ]
      },
      {
        id: "fryums-special",
        name: "Fryums & Specials",
        products: [
          {
            id: 7,
            name: "Ragi Ponga (Nalli)",
            description: "Nachani Finger Pipes Fryums",
            price: 135,
            weight: "500g",
            image: "/products/ragi-ponga.jpg"
          },
          {
            id: 17,
            name: "Tukda Papad Mix",
            description: "Mixed Papad Pieces",
            price: 110,
            weight: "500g",
            image: "/products/tukda-papad-mix.jpg"
          }
        ]
      }
    ]
  },
  "vermicelli": {
    id: "vermicelli",
    name: "Vermicelli (Sevaiyan)",
    description: "Handmade and machine-made wheat vermicelli for authentic taste",
    subcategories: [
      {
        id: "handmade-vermicelli",
        name: "Handmade Vermicelli",
        products: [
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
            id: 23,
            name: "Paat Shevaya",
            description: "Handmade Wheat Vermicelli | 500g",
            price: 155,
            weight: "500g",
            image: "/products/paat-shevaya.jpg"
          },
          {
            id: 22,
            name: "Vaati Shevaya",
            description: "Homemade Vaati Vermicelli",
            price: 160,
            weight: "500g",
            image: "/products/vaati-shevaya.jpg"
          }
        ]
      },
      {
        id: "machine-vermicelli",
        name: "Machine Vermicelli",
        products: [
          {
            id: 21,
            name: "Machine Gahu Shevaya",
            description: "Machine-made Wheat Vermicelli",
            price: 140,
            weight: "500g",
            image: "/products/machine-shevaya.jpg"
          }
        ]
      }
    ]
  },
  "upwas-specials": {
    id: "upwas-specials",
    name: "Upwas Specials",
    description: "Special fasting foods made with devotion and tradition",
    subcategories: [
      {
        id: "sabudana-special",
        name: "Sabudana Special",
        products: [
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
          },
          {
            id: 26,
            name: "Green Chilli Sabudana Papad",
            description: "Spicy Green Chilli Flavor",
            price: 140,
            weight: "500g",
            image: "/products/green-chilli-sabudana.jpg"
          },
          {
            id: 27,
            name: "Red Chilli Sabudana Papad",
            description: "Spicy Red Chilli Flavor",
            price: 140,
            weight: "500g",
            image: "/products/red-chilli-sabudana.jpg"
          },
          {
            id: 28,
            name: "Batata Sabudana Chakali COMBO",
            description: "Red & Green Chilli | Ready to Fry",
            price: 150,
            weight: "500g",
            image: "/products/sabudana-chakali-combo.jpg"
          }
        ]
      },
      {
        id: "potato-snacks",
        name: "Potato Snacks",
        products: [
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
          },
          {
            id: 31,
            name: "Aaloo (Batata Sev)",
            description: "Potato Sev | Ready to Fry",
            price: 130,
            weight: "500g",
            image: "/products/batata-sev.jpg"
          }
        ]
      },
      {
        id: "ready-to-fry",
        name: "Ready to Fry",
        products: [
          {
            id: 32,
            name: "Red Chilli Batata Sabudana Sticks",
            description: "Spicy Red Chilli Sticks | Ready to Fry",
            price: 135,
            weight: "500g",
            image: "/products/red-chilli-sticks.jpg"
          },
          {
            id: 33,
            name: "Green Chilli Batata Sabudana Sticks",
            description: "Spicy Green Chilli Sticks | Ready to Fry",
            price: 135,
            weight: "500g",
            image: "/products/green-chilli-sticks.jpg"
          },
          {
            id: 34,
            name: "Tukda Batata Sabudana Chakali",
            description: "Upwas Special Broken Chakali",
            price: 120,
            weight: "500g",
            image: "/products/tukda-chakali.jpg"
          }
        ]
      },
      {
        id: "fasting-specials",
        name: "Fasting Specials",
        products: [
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
    ]
  }
};

const Category = () => {
  const { categoryId } = useParams();
  const category = categories[categoryId];
  
  // Set first subcategory as active by default
  const [activeSubcategory, setActiveSubcategory] = useState(
    category ? category.subcategories[0] : null
  );

  if (!category) {
    return (
      <div className="min-h-screen bg-amber-50">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-amber-900 mb-4">Category not found</h1>
            <p className="text-amber-700">The category you're looking for doesn't exist.</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50">
      <Navbar />
      
      <main className="py-16">
        {/* Category Header */}
        <div className="bg-white shadow-sm border-b border-amber-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-amber-900 mb-4">
                {category.name}
              </h1>
              <p className="text-lg text-amber-700 max-w-2xl mx-auto">
                {category.description}
              </p>
              <div className="w-24 h-1 bg-amber-400 mx-auto mt-6 rounded-full"></div>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Subcategory Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <div className="flex flex-wrap gap-3 justify-center">
              {category.subcategories.map((subcat) => (
                <motion.button
                  key={subcat.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveSubcategory(subcat)}
                  className={`px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 ${
                    activeSubcategory.id === subcat.id
                      ? 'bg-amber-500 text-white shadow-lg'
                      : 'bg-white text-amber-700 hover:bg-amber-100 shadow-md'
                  }`}
                >
                  {subcat.name}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Active Subcategory Content */}
          <motion.div
            key={activeSubcategory.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-amber-900 mb-2">
                {activeSubcategory.name}
              </h2>
              <p className="text-amber-600">
                {activeSubcategory.products.length} products available
              </p>
            </div>
          
            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
              {activeSubcategory.products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="w-full max-w-xs"
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>

            {/* Empty State */}
            {activeSubcategory.products.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <div className="w-24 h-24 mx-auto bg-amber-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-amber-500 text-2xl">📦</span>
                </div>
                <h3 className="text-xl font-serif font-medium text-amber-900 mb-2">
                  No products available
                </h3>
                <p className="text-amber-700">
                  We're working on adding more products to this category.
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </main>
      
     
    </div>
  );
};

export default Category;