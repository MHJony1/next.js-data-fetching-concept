import Image from 'next/image';
import React from 'react';

const ProductCard = ({product}) => {
  return (
    <div key={product.id} className="max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-shadow duration-300 group">
    
    {/* Product Image Section */}
    <div className="relative h-56 overflow-hidden bg-gray-200">
      <Image 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        width={300}
        height={200}
      />
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg shadow-sm text-xs font-bold text-gray-700">
        ⭐ {product.rating} ({product.reviews})
      </div>
      <div className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold uppercase px-2 py-1 rounded-md">
        {product.brand}
      </div>
    </div>

    {/* Content Section */}
    <div className="p-5">
      <p className="text-xs font-medium text-blue-500 uppercase tracking-wider mb-1">
        {product.category}
      </p>
      
      <h2 className="text-xl font-bold text-gray-800 line-clamp-1 mb-2">
        {product.name}
      </h2>
      
      <p className="text-gray-500 text-sm line-clamp-2 mb-4 h-10">
        {product.description}
      </p>

      <div className="flex items-center justify-between">
        <div>
          <span className="text-sm text-gray-400 block leading-none mb-1">Price</span>
          <span className="text-2xl font-black text-gray-900">${product.price}</span>
        </div>

        <div className="text-right">
             <span className={`inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded-full ${product.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {product.inStock ? '● IN STOCK' : '● OUT OF STOCK'}
            </span>
        </div>
      </div>

      <button className="mt-5 w-full bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-blue-600 transition-colors duration-300 flex items-center justify-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="Status16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        Add to Cart
      </button>
    </div>
  </div>
  );
};

export default ProductCard;