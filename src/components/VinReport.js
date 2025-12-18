import React from 'react';
import { Shield, AlertCircle, CheckCircle } from 'lucide-react';

const VinReport = ({ vin }) => {
  return (
    <div className="card p-6">
      <h2 className="text-xl font-bold mb-4">Перевірка AUTO.RIA за VIN-кодом</h2>
      
      <div className="bg-green-50 border border-green-200 rounded p-4 mb-4">
        <div className="flex items-center mb-2">
          <Shield className="w-5 h-5 text-green-600 mr-2" />
          <span className="font-semibold text-green-800">Перевірка пройдена</span>
        </div>
        <p className="text-sm text-green-700">
          Автомобіль не перебуває в розшуку, не має обтяжень
        </p>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
          <span>Перевірка на розшук</span>
          <div className="flex items-center text-green-600">
            <CheckCircle className="w-4 h-4 mr-1" />
            <span className="text-sm">Пройдено</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
          <span>Перевірка на ДТП</span>
          <div className="flex items-center text-green-600">
            <CheckCircle className="w-4 h-4 mr-1" />
            <span className="text-sm">Не знайдено</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
          <span>Перевірка на заставу</span>
          <div className="flex items-center text-green-600">
            <CheckCircle className="w-4 h-4 mr-1" />
            <span className="text-sm">Чисто</span>
          </div>
        </div>
      </div>
      
      <button className="w-full mt-4 btn-secondary">
        Детальний звіт
      </button>
    </div>
  );
};

export default VinReport;