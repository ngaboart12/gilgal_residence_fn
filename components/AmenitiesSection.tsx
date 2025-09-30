'use client';

import React from 'react';
import { Wifi, Car, UtensilsCrossed, Dumbbell, CheckCircle } from 'lucide-react';

const AmenitiesSection: React.FC = () => {
  return (
    <section id="amenities" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 px-4">World-Class Amenities</h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">Everything you need for a comfortable and luxurious stay</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="text-center group">
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl sm:rounded-3xl w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-200 shadow-lg">
              <Wifi className="h-8 w-8 sm:h-10 sm:w-10 text-blue-600" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Free WiFi</h3>
            <p className="text-sm sm:text-base text-gray-600">High-speed internet throughout</p>
          </div>
          
          <div className="text-center group">
            <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-2xl sm:rounded-3xl w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-200 shadow-lg">
              <Car className="h-8 w-8 sm:h-10 sm:w-10 text-green-600" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Parking</h3>
            <p className="text-sm sm:text-base text-gray-600">Secure covered parking</p>
          </div>
          
          <div className="text-center group">
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl sm:rounded-3xl w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-200 shadow-lg">
              <UtensilsCrossed className="h-8 w-8 sm:h-10 sm:w-10 text-purple-600" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Kitchen</h3>
            <p className="text-sm sm:text-base text-gray-600">Fully equipped kitchens</p>
          </div>
          
          <div className="text-center group">
            <div className="bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl sm:rounded-3xl w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-200 shadow-lg">
              <Dumbbell className="h-8 w-8 sm:h-10 sm:w-10 text-orange-600" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Fitness Center</h3>
            <p className="text-sm sm:text-base text-gray-600">State-of-the-art gym</p>
          </div>
        </div>

        {/* Additional amenities in a more visual layout */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-blue-100">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Premium Services</h3>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center">
                <div className="bg-blue-600 rounded-full p-1.5 sm:p-2 mr-3 sm:mr-4 flex-shrink-0">
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <span className="text-sm sm:text-base text-gray-700">24/7 Concierge Service</span>
              </div>
              <div className="flex items-center">
                <div className="bg-blue-600 rounded-full p-1.5 sm:p-2 mr-3 sm:mr-4 flex-shrink-0">
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <span className="text-sm sm:text-base text-gray-700">Daily Housekeeping</span>
              </div>
              <div className="flex items-center">
                <div className="bg-blue-600 rounded-full p-1.5 sm:p-2 mr-3 sm:mr-4 flex-shrink-0">
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <span className="text-sm sm:text-base text-gray-700">Room Service</span>
              </div>
              <div className="flex items-center">
                <div className="bg-blue-600 rounded-full p-1.5 sm:p-2 mr-3 sm:mr-4 flex-shrink-0">
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <span className="text-sm sm:text-base text-gray-700">Laundry & Dry Cleaning</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-green-100">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Comfort Features</h3>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center">
                <div className="bg-green-600 rounded-full p-1.5 sm:p-2 mr-3 sm:mr-4 flex-shrink-0">
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <span className="text-sm sm:text-base text-gray-700">Climate Control</span>
              </div>
              <div className="flex items-center">
                <div className="bg-green-600 rounded-full p-1.5 sm:p-2 mr-3 sm:mr-4 flex-shrink-0">
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <span className="text-sm sm:text-base text-gray-700">Smart TV with Streaming</span>
              </div>
              <div className="flex items-center">
                <div className="bg-green-600 rounded-full p-1.5 sm:p-2 mr-3 sm:mr-4 flex-shrink-0">
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <span className="text-sm sm:text-base text-gray-700">Premium Toiletries</span>
              </div>
              <div className="flex items-center">
                <div className="bg-green-600 rounded-full p-1.5 sm:p-2 mr-3 sm:mr-4 flex-shrink-0">
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <span className="text-sm sm:text-base text-gray-700">Workspace Setup</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
