import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const BooksCard = ({book}) => {
  return (
    <div key={book.id} className="group relative flex flex-col w-full max-w-sm bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
    
    {/* Book Cover Image */}
    <div className="relative h-60 overflow-hidden bg-slate-100">
      <Image
        src={book.image}
        alt={book.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        width={300}
        height={200}
      />
      {/* Category Badge */}
      <div className="absolute top-4 left-4">
        <span className="bg-white/90 backdrop-blur-sm text-slate-800 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm uppercase tracking-wider">
          {book.category}
        </span>
      </div>
    </div>

    {/* Book Details */}
    <div className="flex flex-col flex-1 p-5">
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-1">
          <span className="text-yellow-500 text-sm">★</span>
          <span className="text-sm font-bold text-slate-700">{book.rating}</span>
          <span className="text-xs text-slate-400">({book.reviews} reviews)</span>
        </div>
        {/* Stock Status */}
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${book.inStock ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
          {book.inStock ? 'IN STOCK' : 'OUT OF STOCK'}
        </span>
      </div>
      
      <h3 className="text-lg font-bold text-slate-900 leading-tight mb-1 group-hover:text-blue-600 transition-colors">
        {book.title}
      </h3>
      
      <p className="text-sm text-slate-500 font-medium mb-3">
        by <span className="text-slate-700">{book.author}</span>
      </p>

      <p className="text-sm text-slate-600 line-clamp-2 mb-4 italic">
        {book.description}
      </p>

      {/* Price and Action */}
      <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100">
        <div className="flex flex-col">
          <span className="text-xs text-slate-400">Price</span>
          <span className="text-xl font-black text-slate-900">${book.price}</span>
        </div>
        
        <Link href={`/books/${book.id}`} className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-xl transition-all active:scale-95 shadow-md shadow-blue-100"> Show Detail
        </Link>
      </div>
    </div>
  </div>
  );
};

export default BooksCard;