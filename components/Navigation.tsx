'use client';

import React, { useState } from 'react';
import { Building, Settings, Menu, X } from 'lucide-react';
import Link from 'next/link';

interface NavigationProps {
  isScrolled: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ isScrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 border-b shadow-lg transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md border-gray-200' 
        : 'bg-white/10 backdrop-blur-xl border-white/20'
    }`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <Building className={`h-6 w-6 sm:h-8 sm:w-8 mr-2 sm:mr-3 transition-colors duration-300 ${
              isScrolled ? 'text-blue-600' : 'text-white drop-shadow-md'
            }`} />
            <span className={`text-lg sm:text-xl md:text-2xl font-bold transition-colors duration-300 ${
              isScrolled ? 'text-gray-900' : 'text-white drop-shadow-md'
            }`}>
              <span className="hidden sm:inline">Gilgal Residence</span>
              <span className="sm:hidden">Gilgal</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex space-x-4 xl:space-x-6">
            <a href="#rooms" className={`px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
              isScrolled 
                ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
                : 'text-white/90 hover:text-white hover:bg-white/10'
            }`}>Rooms</a>
            <a href="#apartments" className={`px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
              isScrolled 
                ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
                : 'text-white/90 hover:text-white hover:bg-white/10'
            }`}>Apartments</a>
            <a href="#videos" className={`px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
              isScrolled 
                ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
                : 'text-white/90 hover:text-white hover:bg-white/10'
            }`}>Videos</a>
            <a href="#amenities" className={`px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
              isScrolled 
                ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
                : 'text-white/90 hover:text-white hover:bg-white/10'
            }`}>Amenities</a>
            <a href="#contact" className={`px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
              isScrolled 
                ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
                : 'text-white/90 hover:text-white hover:bg-white/10'
            }`}>Contact</a>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-1 sm:space-x-2 md:space-x-3">
            <a href="tel:+250796695560" className={`hidden md:flex text-xs md:text-sm font-medium transition-colors duration-300 ${
              isScrolled 
                ? 'text-gray-600 hover:text-blue-600' 
                : 'text-white/80 hover:text-white drop-shadow-sm'
            }`}>
              +250 796 695 560
            </a>
            <Link 
              href="/admin-dashboard-2024" 
              className={`hidden xl:flex items-center px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
                isScrolled 
                  ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' 
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              <Settings className="h-4 w-4 mr-1" />
              Admin
            </Link>
            <a 
              target="_blank" 
              href="https://wa.me/250796695560" 
              className={`px-3 py-2 sm:px-4 sm:py-2.5 md:px-6 md:py-3 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-xl ${
                isScrolled 
                  ? 'bg-green-500 text-white hover:bg-green-600' 
                  : 'bg-green-500/90 backdrop-blur-sm text-white hover:bg-green-600 border border-green-400/30'
              }`}
            >
              <span className="hidden sm:inline">WhatsApp</span>
              <span className="sm:hidden">WA</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isScrolled 
                  ? 'text-gray-700 hover:bg-blue-50' 
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className={`lg:hidden border-t ${
          isScrolled ? 'border-gray-200 bg-white/95' : 'border-white/20 bg-white/10'
        } backdrop-blur-md`}>
          <div className="px-4 py-6 space-y-3">
            <a 
              href="#rooms" 
              onClick={closeMobileMenu}
              className={`block px-4 py-3 rounded-lg font-semibold transition-colors ${
                isScrolled 
                  ? 'text-gray-700 hover:bg-blue-50 hover:text-blue-600' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              Rooms
            </a>
            <a 
              href="#apartments" 
              onClick={closeMobileMenu}
              className={`block px-4 py-3 rounded-lg font-semibold transition-colors ${
                isScrolled 
                  ? 'text-gray-700 hover:bg-blue-50 hover:text-blue-600' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              Apartments
            </a>
            <a 
              href="#videos" 
              onClick={closeMobileMenu}
              className={`block px-4 py-3 rounded-lg font-semibold transition-colors ${
                isScrolled 
                  ? 'text-gray-700 hover:bg-blue-50 hover:text-blue-600' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              Videos
            </a>
            <a 
              href="#amenities" 
              onClick={closeMobileMenu}
              className={`block px-4 py-3 rounded-lg font-semibold transition-colors ${
                isScrolled 
                  ? 'text-gray-700 hover:bg-blue-50 hover:text-blue-600' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              Amenities
            </a>
            <a 
              href="#contact" 
              onClick={closeMobileMenu}
              className={`block px-4 py-3 rounded-lg font-semibold transition-colors ${
                isScrolled 
                  ? 'text-gray-700 hover:bg-blue-50 hover:text-blue-600' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              Contact
            </a>
            <div className="pt-4 border-t border-gray-200/20">
              <Link 
                href="/admin-dashboard-2024"
                onClick={closeMobileMenu}
                className={`flex items-center px-4 py-3 rounded-lg font-semibold transition-colors ${
                  isScrolled 
                    ? 'text-gray-700 hover:bg-blue-50 hover:text-blue-600' 
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <Settings className="h-5 w-5 mr-2" />
                Admin Dashboard
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
