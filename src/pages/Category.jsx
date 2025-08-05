import React from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';

// Sample data
const categories = {
  1: {
    name: "Papads & Fryums",
    subcategories: [
      {
        id: 101,
        name: "Millet Papads",
        products: [
          {
            id: 1001,
            name: "Ragi Papad",
            price: 120,
            image: "https://images.unsplash.com/photo-1601050690597-df0568f70950"
          }
        ]
      },
      // More subcategories
    ]
  },
  // More categories
};

const Category = () => {
  const { categoryId } = useParams();
  const category = categories[categoryId];
  const [activeSubcategory, setActiveSubcategory] = useState(category.subcategories[0]);

  if (!category) return <div>Category not found</div>;

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8">{category.name}</h1>
          
          {/* Subcategory Navigation */}
          <div className="flex flex-wrap gap-2 mb-8">
            {category.subcategories.map(subcat => (
              <button
                key={subcat.id}
                onClick={() => setActiveSubcategory(subcat)}
                className={`px-4 py-2 rounded-full ${
                  activeSubcategory.id === subcat.id
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                {subcat.name}
              </button>
            ))}
          </div>
          
          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {activeSubcategory.products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Category;