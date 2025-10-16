// pages/SearchResults.js
import React from 'react';
import { useLocation } from 'react-router-dom';

const SearchResults = () => {
  const location = useLocation();
  const { searchQuery, results } = location.state || {};

  return (
    <div className="min-h-screen bg-[#FFFBEB] pt-28 pb-20">
      <div className="container mx-auto px-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Search Results for "{searchQuery}"
        </h1>
        
        {results && results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {results.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-md p-4">
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-lg mb-4" />
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <p className="text-amber-600 font-bold">₹{product.price}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">No products found for "{searchQuery}"</p>
        )}
      </div>
    </div>
  );
};

export default SearchResults;