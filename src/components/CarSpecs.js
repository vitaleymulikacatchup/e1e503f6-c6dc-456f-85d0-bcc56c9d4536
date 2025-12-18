import React from 'react';

const CarSpecs = ({ carData }) => {
  const specs = [
    { label: 'VIN код', value: carData.vin },
    { label: 'Рік випуску', value: carData.year },
    { label: 'Пробіг', value: `${carData.mileage} км` },
    { label: 'Тип палива', value: carData.fuel },
    { label: 'Об\'єм двигуна', value: `${carData.engine} л` },
    { label: 'Коробка передач', value: carData.transmission },
    { label: 'Привід', value: carData.drive },
    { label: 'Кузов', value: '4-door Coupe' },
    { label: 'Колір', value: 'Чорний металік' },
    { label: 'Салон', value: 'Шкіра чорна' },
    { label: 'Технічний стан', value: 'Відмінний' },
    { label: 'Розмитнений', value: 'Так' }
  ];
  
  return (
    <div className="card p-6">
      <h2 className="text-xl font-bold mb-4">Технічні характеристики</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {specs.map((spec, index) => (
          <div key={index} className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-gray-600">{spec.label}:</span>
            <span className="font-medium">{spec.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CarSpecs;