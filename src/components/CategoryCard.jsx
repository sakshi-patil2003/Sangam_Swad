import React from 'react';
import { Link } from 'react-router-dom';

const CategoryCard = ({ category }) => {
  return (
    <Link 
      to={`/category/${category.id}`}
      className="group relative block overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow"
    >
      <img
        src={category.image}
        alt={category.name}
        className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-6">
        <h3 className="text-xl font-bold text-white">{category.name}</h3>
        <p className="text-gray-200">{category.productCount} products</p>
      </div>
    </Link>
  );
};

export default CategoryCard;