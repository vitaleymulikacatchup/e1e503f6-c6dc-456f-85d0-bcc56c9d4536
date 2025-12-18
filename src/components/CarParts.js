import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const fadeUpPreset = (delay = 0, duration = 0.8) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const CarParts = () => {
  const shouldReduceMotion = useReducedMotion();
  
  const parts = [
    {
      id: 1,
      title: "Двигун",
      description: "4.0 л V8 Biturbo",
      price: "від 25 000 $",
      image: "https://cdn3.riastatic.com/photosnew/auto/parts/engine__539025078f.jpg"
    },
    {
      id: 2,
      title: "Амортизатори",
      description: "Передні та задні",
      price: "від 800 $",
      image: "https://cdn3.riastatic.com/photosnew/auto/parts/suspension__539025079f.jpg"
    },
    {
      id: 3,
      title: "Кузовні деталі",
      description: "Бампери, крила, двері",
      price: "від 500 $",
      image: "https://cdn3.riastatic.com/photosnew/auto/parts/body__539025080f.jpg"
    },
    {
      id: 4,
      title: "Електроніка",
      description: "Блоки управління, датчики",
      price: "від 200 $",
      image: "https://cdn3.riastatic.com/photosnew/auto/parts/electronics__539025081f.jpg"
    }
  ];
  
  const MotionDiv = shouldReduceMotion ? 'div' : motion.div;
  
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Запчастини для Mercedes-Benz AMG GT 4-door Coupe</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {parts.map((part, index) => (
          <MotionDiv 
            key={part.id}
            {...(shouldReduceMotion ? {} : fadeUpPreset(index * 0.1, 0.6))}
            className="card overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div className="relative">
              <img 
                src={part.image} 
                alt={part.title}
                className="w-full h-32 object-cover"
              />
            </div>
            
            <div className="p-4">
              <h3 className="font-semibold mb-1">{part.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{part.description}</p>
              <div className="text-lg font-bold text-ria-green mb-3">
                {part.price}
              </div>
              
              <button className="w-full btn-secondary text-sm flex items-center justify-center">
                <ExternalLink className="w-3 h-3 mr-1" />
                Переглянути
              </button>
            </div>
          </MotionDiv>
        ))}
      </div>
      
      <div className="text-center mt-8">
        <button className="btn-primary">
          Всі запчастини для Mercedes-Benz
        </button>
      </div>
    </div>
  );
};

export default CarParts;