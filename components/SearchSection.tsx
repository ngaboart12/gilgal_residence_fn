'use client';

import React, { useState } from 'react';
import { Building, DollarSign, Users, Search } from 'lucide-react';

const SearchSection: React.FC = () => {
  const [searchForm, setSearchForm] = useState({ 
    roomType: '', 
    budget: '', 
    guests: 1 
  });

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search submitted:', searchForm);
  };

  return (
    <section className="py-20 bg-white relative">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-indigo-50/50"></div>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-100">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Find Your Perfect Stay</h2>
            <p className="text-xl text-gray-600">Discover luxury accommodation tailored to your needs</p>
          </div>
          
          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="relative group">
              <label className="block text-sm font-semibold text-gray-700 mb-3">Room Type</label>
              <select
                value={searchForm.roomType}
                onChange={(e) => setSearchForm({...searchForm, roomType: e.target.value})}
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-10 transition-all duration-200 hover:border-gray-300"
              >
                <option value="">Select Room Type</option>
                <option value="studio">Studio</option>
                <option value="one-bedroom">One Bedroom</option>
                <option value="two-bedroom">Two Bedroom</option>
                <option value="apartment">Entire Apartment</option>
              </select>
              <Building className="absolute right-4 top-12 h-5 w-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
            </div>
            
            <div className="relative group">
              <label className="block text-sm font-semibold text-gray-700 mb-3">Budget Range</label>
              <select
                value={searchForm.budget}
                onChange={(e) => setSearchForm({...searchForm, budget: e.target.value})}
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-10 transition-all duration-200 hover:border-gray-300"
              >
                <option value="">Select Budget</option>
                <option value="100-200">$100 - $200</option>
                <option value="200-300">$200 - $300</option>
                <option value="300-500">$300 - $500</option>
                <option value="500+">$500+</option>
              </select>
              <DollarSign className="absolute right-4 top-12 h-5 w-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
            </div>
            
            <div className="relative group">
              <label className="block text-sm font-semibold text-gray-700 mb-3">Guests</label>
              <select
                value={searchForm.guests}
                onChange={(e) => setSearchForm({...searchForm, guests: Number(e.target.value)})}
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-10 transition-all duration-200 hover:border-gray-300"
              >
                {[...Array(10)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1} Guest{i + 1 > 1 ? 's' : ''}</option>
                ))}
              </select>
              <Users className="absolute right-4 top-12 h-5 w-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
            </div>
            
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Search className="h-5 w-5 mr-2" />
                Search Now
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default SearchSection;
