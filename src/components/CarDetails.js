import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, Phone, MessageCircle, Star, MapPin, Calendar, Eye, ExternalLink } from 'lucide-react';
import CarGallery from './CarGallery';
import CarInfo from './CarInfo';
import CarSpecs from './CarSpecs';
import VinReport from './VinReport';
import SimilarCars from './SimilarCars';
import CarParts from './CarParts';

const fadeUpPreset = (delay = 0, duration = 0.8) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const CarDetails = () => {
  const shouldReduceMotion = useReducedMotion();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const carImages = [
    "https://cdn3.riastatic.com/photosnew/auto/photo/mercedes-benz_amg-gt-4-door-coupe__539025074f.jpg",
    "https://cdn3.riastatic.com/photosnew/auto/photo/mercedes-benz_amg-gt-4-door-coupe__539025074f_1.jpg",
    "https://cdn3.riastatic.com/photosnew/auto/photo/mercedes-benz_amg-gt-4-door-coupe__539025074f_2.jpg"
  ];

  const carData = {
    title: "Mercedes-Benz AMG GT 4-door Coupe 2019",
    price: "99 900",
    currency: "$",
    year: 2019,
    mileage: "41 000",
    engine: "4.0",
    fuel: "Бензин",
    transmission: "Автомат",
    drive: "Повний",
    location: "Київ",
    vin: "WDDYK7HA1KA123456",
    id: "39025074"
  };

  const MotionSection = shouldReduceMotion ? 'section' : motion.section;
  const MotionDiv = shouldReduceMotion ? 'div' : motion.div;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumbs */}
      <MotionDiv {...(shouldReduceMotion ? {} : fadeUpPreset(0, 0.6))} className="text-sm text-gray-600 mb-4">
        <span>Головна</span> / <span>Легкові</span> / <span>Mercedes-Benz</span> / <span>AMG GT 4-door Coupe</span>
      </MotionDiv>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - Car gallery and info */}
        <div className="lg:col-span-2 space-y-6">
          <MotionSection {...(shouldReduceMotion ? {} : fadeUpPreset(0.1, 0.8))}>
            <CarGallery images={carImages} />
          </MotionSection>
          
          <MotionSection {...(shouldReduceMotion ? {} : fadeUpPreset(0.2, 0.8))}>
            <CarInfo carData={carData} />
          </MotionSection>
          
          <MotionSection {...(shouldReduceMotion ? {} : fadeUpPreset(0.3, 0.8))}>
            <CarSpecs carData={carData} />
          </MotionSection>
          
          <MotionSection {...(shouldReduceMotion ? {} : fadeUpPreset(0.4, 0.8))}>
            <VinReport vin={carData.vin} />
          </MotionSection>
        </div>

        {/* Right column - Price and contact */}
        <div className="space-y-6">
          <MotionDiv {...(shouldReduceMotion ? {} : fadeUpPreset(0.1, 0.8))} className="card p-6">
            <h1 className="text-xl font-bold mb-4">{carData.title}</h1>
            
            <div className="text-3xl font-bold text-ria-green mb-4">
              {carData.price} {carData.currency}
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Рік випуску:</span>
                <span>{carData.year}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Пробіг:</span>
                <span>{carData.mileage} км</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Двигун:</span>
                <span>{carData.engine} л</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Коробка:</span>
                <span>{carData.transmission}</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <button className="w-full btn-green flex items-center justify-center">
                <Phone className="w-4 h-4 mr-2" />
                Показати телефон
              </button>
              <button className="w-full btn-secondary flex items-center justify-center">
                <MessageCircle className="w-4 h-4 mr-2" />
                Написати повідомлення
              </button>
              <button className="w-full btn-secondary flex items-center justify-center">
                <Heart className="w-4 h-4 mr-2" />
                Додати в обране
              </button>
            </div>
            
            <div className="mt-6 pt-6 border-t border-ria-border">
              <div className="flex items-center text-sm text-gray-600 mb-2">
                <MapPin className="w-4 h-4 mr-1" />
                {carData.location}
              </div>
              <div className="flex items-center text-sm text-gray-600 mb-2">
                <Calendar className="w-4 h-4 mr-1" />
                Оновлено 2 дні тому
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Eye className="w-4 h-4 mr-1" />
                Переглядів: 1,234
              </div>
            </div>
          </MotionDiv>
          
          {/* Advertisement */}
          <MotionDiv {...(shouldReduceMotion ? {} : fadeUpPreset(0.2, 0.8))} className="card p-4">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded">
              <h3 className="font-bold mb-2">СТРАХУВАННЯ АВТО</h3>
              <p className="text-sm mb-3">Оформи полісу онлайн за 5 хвилин</p>
              <button className="bg-white text-blue-600 px-4 py-2 rounded text-sm font-medium">
                Розрахувати вартість
              </button>
            </div>
          </MotionDiv>
        </div>
      </div>
      
      {/* Additional sections */}
      <div className="mt-12 space-y-12">
        <MotionSection {...(shouldReduceMotion ? {} : fadeUpPreset(0.5, 0.8))}>
          <SimilarCars />
        </MotionSection>
        
        <MotionSection {...(shouldReduceMotion ? {} : fadeUpPreset(0.6, 0.8))}>
          <CarParts />
        </MotionSection>
      </div>
    </div>
  );
};

export default CarDetails;