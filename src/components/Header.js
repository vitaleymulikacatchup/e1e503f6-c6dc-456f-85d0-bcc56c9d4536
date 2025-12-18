import React, { useState } from 'react';
import { Menu, X, ChevronDown, Heart, User, Plus } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top banner */}
      <div className="bg-blue-600 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center text-sm">
          <span className="mr-2">🇺🇦</span>
          <span>Донат до донату – автівка на фронт! Подвоїмо кожну гривню!</span>
        </div>
      </div>

      {/* Main header */}
      <header className="bg-white border-b border-ria-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="bg-ria-orange text-white px-3 py-1 rounded text-lg font-bold mr-2">
                auto
              </div>
              <div className="bg-ria-blue text-white px-3 py-1 rounded text-lg font-bold">
                RIA
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-ria-text hover:text-ria-orange transition-colors">
                Вживані авто
              </a>
              <a href="#" className="text-ria-text hover:text-ria-orange transition-colors">
                Нові авто
              </a>
              <div className="relative group">
                <button className="flex items-center text-ria-text hover:text-ria-orange transition-colors">
                  Все для авто
                  <ChevronDown className="ml-1 w-4 h-4" />
                </button>
              </div>
              <a href="#" className="text-ria-text hover:text-ria-orange transition-colors">
                GARAGE AUTO.RIA
              </a>
              <a href="#" className="text-ria-text hover:text-ria-orange transition-colors">
                Підтримка 24/7
              </a>
            </nav>

            {/* Right side */}
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-gray-100 rounded">
                <Heart className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded">
                <User className="w-5 h-5" />
              </button>
              <button className="btn-primary flex items-center">
                <Plus className="w-4 h-4 mr-2" />
                Продати авто
              </button>
              
              {/* Mobile menu button */}
              <button 
                className="md:hidden p-2"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-ria-border">
            <nav className="px-4 py-4 space-y-4">
              <a href="#" className="block text-ria-text hover:text-ria-orange">
                Вживані авто
              </a>
              <a href="#" className="block text-ria-text hover:text-ria-orange">
                Нові авто
              </a>
              <a href="#" className="block text-ria-text hover:text-ria-orange">
                Все для авто
              </a>
              <a href="#" className="block text-ria-text hover:text-ria-orange">
                GARAGE AUTO.RIA
              </a>
              <a href="#" className="block text-ria-text hover:text-ria-orange">
                Підтримка 24/7
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;