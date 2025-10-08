import React from 'react';
import Men from '../assets/images/man-enjoyig-shopping.webp';
import Womans from '../assets/images/womans.webp';
import Kids from '../assets/images/kids.webp';

const CategoriesSection = () => {
  const categories = [
    {
      id: 1,
      name: 'Men',
      image: Men,
      count: 120,
    },
    {
      id: 2,
      name: 'Women',
      image: Womans,
      count: 98,
    },
    {
      id: 3,
      name: 'Kids',
      image: Kids,
      count: 45,
    },
  ];

  return (
    <div className="py-12 bg-gray-50 text-center">
      {/* Title */}
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-10">
        Shop by Categories
      </h2>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition duration-300 cursor-pointer overflow-hidden"
          >
            <div className="overflow-hidden">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-60 object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-700">
                {category.name}
              </h3>
              {category.count !== undefined && (
                <p className="text-sm text-gray-500">
                  {category.count} products
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoriesSection;
