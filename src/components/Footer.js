import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-ria-dark text-white mt-16">
      {/* Top section */}
      <div className="bg-ria-orange py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">ЗНАЄМО ВСЕ ПРО ПЕРЕВІРКИ!</h2>
          <p className="mb-6">Ми не просто перевіряємо стан автомобіля</p>
          <button className="bg-white text-ria-orange px-8 py-3 rounded font-semibold hover:bg-gray-100 transition-colors">
            Дізнатися більше
          </button>
        </div>
      </div>
      
      {/* Main footer */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company info */}
            <div>
              <div className="flex items-center mb-4">
                <div className="bg-ria-orange text-white px-3 py-1 rounded text-lg font-bold mr-2">
                  auto
                </div>
                <div className="bg-ria-blue text-white px-3 py-1 rounded text-lg font-bold">
                  RIA
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Служба турботи про користувачів 24/7
              </p>
              <p className="text-gray-400 text-sm">
                Допомога по сайту
              </p>
            </div>
            
            {/* Links */}
            <div>
              <h3 className="font-semibold mb-4">Компанія</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Угода про надання послуг</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Політика Приватності</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Мапа сайту</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Допомога</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Повернутися до попередньої версії</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Українська</a></li>
              </ul>
            </div>
            
            {/* Social media */}
            <div>
              <h3 className="font-semibold mb-4">Соціальні мережі</h3>
              <div className="flex space-x-3">
                <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                  <Phone className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          {/* Bottom */}
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>© 2014-2025 RIA.com</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;