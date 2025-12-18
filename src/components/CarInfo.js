import React from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

const CarInfo = ({ carData }) => {
  return (
    <div className="card p-6">
      <h2 className="text-xl font-bold mb-4">Опис від продавця</h2>
      
      <div className="bg-blue-50 border border-blue-200 rounded p-4 mb-6">
        <div className="flex items-start">
          <AlertCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm text-blue-800 mb-2">
              Автомобіль перевірено на предмет розшуку правоохоронними органами
            </p>
            <p className="text-xs text-blue-600">
              Дані надані Міністерством внутрішніх справ України
            </p>
          </div>
        </div>
      </div>
      
      <div className="space-y-4">
        <div>
          <h3 className="font-semibold mb-2">Опис від продавця</h3>
          <p className="text-gray-700">
            Продається Mercedes-Benz AMG GT 63 S 4MATIC+ 4-door Coupe 2019 року. 
            Автомобіль в ідеальному стані, один власник, повна сервісна історія. 
            Всі ТО проходились у офіційного дилера. Комплектація топ.
          </p>
        </div>
        
        <div>
          <h3 className="font-semibold mb-2">Додаткова інформація</h3>
          <ul className="space-y-1 text-sm">
            <li className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
              Один власник
            </li>
            <li className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
              Повна сервісна історія
            </li>
            <li className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
              Не битий, не фарбований
            </li>
            <li className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
              Всі ключі в наявності
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CarInfo;