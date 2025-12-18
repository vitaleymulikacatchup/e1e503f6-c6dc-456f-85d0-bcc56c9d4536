import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CarGallery = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };
  
  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };
  
  return (
    <div className="relative">
      <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
        <img 
          src={images[currentIndex]} 
          alt="Mercedes-Benz AMG GT"
          className="w-full h-full object-cover"
        />
        
        {/* Navigation arrows */}
        <button 
          onClick={prevImage}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-opacity"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <button 
          onClick={nextImage}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-opacity"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
        
        {/* Image counter */}
        <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded">
          {currentIndex + 1} з {images.length}
        </div>
      </div>
      
      {/* Thumbnail navigation */}
      <div className="flex space-x-2 mt-4">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-20 h-16 rounded overflow-hidden border-2 ${
              index === currentIndex ? 'border-ria-orange' : 'border-gray-300'
            }`}
          >
            <img 
              src={image} 
              alt={`Thumbnail ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default CarGallery;