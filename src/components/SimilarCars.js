import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Heart, Eye } from 'lucide-react';

const fadeUpPreset = (delay = 0, duration = 0.8) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const SimilarCars = () => {
  const shouldReduceMotion = useReducedMotion();
  
  const similarCars = [
    {
      id: 1,
      title: "Porsche Cayenne Coupe 2019",
      price: "85 900",
      year: 2019,
      mileage: "35 000",
      location: "Київ",
      image: "https://cdn3.riastatic.com/photosnew/auto/photo/porsche_cayenne__539025075f.jpg"
    },
    {
      id: 2,
      title: "Audi RS6 2021",
      price: "120 000",
      year: 2021,
      mileage: "15 000",
      location: "Одеса",
      image: "https://cdn3.riastatic.com/photosnew/auto/photo/audi_rs6__539025076f.jpg"
    },
    {
      id: 3,
      title: "BMW M8 Gran Coupe 2020",
      price: "95 500",
      year: 2020,
      mileage: "28 000",
      location: "Львів",
      image: "https://cdn3.riastatic.com/photosnew/auto/photo/bmw_m8__539025077f.jpg"
    }
  ];
  
  const MotionDiv = shouldReduceMotion ? 'div' : motion.div;
  
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Схожі оголошення</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {similarCars.map((car, index) => (
          <MotionDiv 
            key={car.id}
            {...(shouldReduceMotion ? {} : fadeUpPreset(index * 0.1, 0.6))}
            className="card overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div className="relative">
              <img 
                src={car.image} 
                alt={car.title}
                className="w-full h-48 object-cover"
              />
              <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow hover:bg-gray-50">
                <Heart className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-4">
              <h3 className="font-semibold mb-2 line-clamp-2">{car.title}</h3>
              
              <div className="text-xl font-bold text-ria-green mb-3">
                {car.price} $
              </div>
              
              <div className="space-y-1 text-sm text-gray-600 mb-3">
                <div className="flex justify-between">
                  <span>Рік:</span>
                  <span>{car.year}</span>
                </div>
                <div className="flex justify-between">
                  <span>Пробіг:</span>
                  <span>{car.mileage} км</span>
                </div>
                <div className="flex justify-between">
                  <span>Місто:</span>
                  <span>{car.location}</span>
                </div>
              </div>
              
              <div className="flex items-center text-xs text-gray-500">
                <Eye className="w-3 h-3 mr-1" />
                <span>Переглядів: 456</span>
              </div>
            </div>
          </MotionDiv>
        ))}
      </div>
      
      <div className="text-center mt-8">
        <button className="btn-secondary">
          Показати більше
        </button>
      </div>
    </div>
  );
};

export default SimilarCars;