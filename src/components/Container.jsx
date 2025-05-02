import React from 'react';

const Container = ({ children }) => {
  return (
    <div className="container d-flex justify-content-center align-items-center">
      <div 
        className="border shadow-lg bg-dark text-white p-1 rounded-4 w-100"
        style={{ minHeight: '60px', maxWidth: '600px' }}
      >
        {children}
      </div>
    </div>
  );
};

export default Container;
