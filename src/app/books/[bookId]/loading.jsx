import React from 'react';

const BookLoading = () => {
  return (
    <div className='max-w-7xl mx-auto flex justify-center items-center'>
      <h2>Loading Book Details...</h2>
      <span className="loading loading-spinner text-warning"></span>
    </div>
  );
};

export default BookLoading;