'use client';

import React from 'react';
import { Award, ArrowRight, Video, CheckCircle, Crown, Zap, Shield, Target, Star } from 'lucide-react';
import Image from 'next/image';

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/backround.jpg" 
          width={1920}
          height={1080}
          alt="Luxury residence"
          className="w-full h-full object-cover"
        />
        {/* Enhanced overlay with better visibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 via-gray-900/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-900/50"></div>
      </div>
      
      {/* Hero Content with top padding to account for fixed navbar */}
      <div className="relative flex-1 flex items-center pt-16 sm:pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 md:py-32 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-white/20 backdrop-blur-md rounded-full text-white font-semibold text-xs sm:text-sm mb-4 sm:mb-6 border border-white/30">
                <Award className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                Award-Winning Luxury Residence
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight text-white drop-shadow-lg">
                Experience 
                <span className="block text-blue-300 drop-shadow-lg">Premium Living</span>
                <span className="block">at Gilgal Residence</span>
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 text-gray-100 leading-relaxed max-w-xl mx-auto lg:mx-0 drop-shadow-md px-4 sm:px-0">
                Discover unparalleled comfort and luxury in our meticulously designed accommodations. From stylish studios to spacious penthouses, every detail is crafted for your perfect stay.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-12 px-4 sm:px-0">
                <button 
                  onClick={() => document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-blue-600 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-semibold text-base sm:text-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center backdrop-blur-sm"
                >
                  Explore Rooms
                  <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 ml-2" />
                </button>
                <button 
                  onClick={() => document.getElementById('videos')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white/20 backdrop-blur-md text-white border-2 border-white/40 px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-semibold text-base sm:text-lg hover:bg-white/30 transition-all duration-200 shadow-lg flex items-center justify-center"
                >
                  <Video className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                  Virtual Tour
                </button>
              </div>
              
              {/* Key Features */}
              <div className="flex flex-wrap gap-4 sm:gap-6 justify-center lg:justify-start px-4 sm:px-0">
                <div className="flex items-center text-white drop-shadow-md">
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-300 mr-2" />
                  <span className="font-medium text-sm sm:text-base">24/7 Concierge</span>
                </div>
                <div className="flex items-center text-white drop-shadow-md">
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-300 mr-2" />
                  <span className="font-medium text-sm sm:text-base">Premium Amenities</span>
                </div>
                <div className="flex items-center text-white drop-shadow-md">
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-300 mr-2" />
                  <span className="font-medium text-sm sm:text-base">Prime Location</span>
                </div>
              </div>
            </div>
            
            {/* Right Content - Professional Excellence Showcase */}
            <div className="lg:justify-self-end w-full px-4 sm:px-0">
              <div className="bg-white/20 backdrop-blur-md rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/40 shadow-2xl">
                <div className="text-center mb-6 sm:mb-8">
                  <div className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full mb-3 sm:mb-4">
                    <Crown className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-300 mr-2" />
                    <span className="text-white font-bold text-xs sm:text-sm">Excellence Guaranteed</span>
                  </div>
                  <h3 className="text-white text-2xl sm:text-3xl font-bold mb-2 drop-shadow-lg">Why Choose Gilgal</h3>
                  <p className="text-gray-200 text-xs sm:text-sm">Setting the standard for luxury hospitality</p>
                </div>
                
                {/* Key Differentiators */}
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center p-3 sm:p-4 bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-white/20">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-full p-2 mr-3 sm:mr-4 flex-shrink-0">
                      <Zap className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">Instant Booking</div>
                      <div className="text-gray-300 text-xs">Reserve in under 60 seconds</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center p-3 sm:p-4 bg-white/10 rounded-xl sm:rounded-2xl border border-white/20">
                    <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-full p-2 mr-3 sm:mr-4 flex-shrink-0">
                      <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">Secure & Safe</div>
                      <div className="text-gray-300 text-xs">Advanced security systems</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center p-3 sm:p-4 bg-white/10 rounded-xl sm:rounded-2xl border border-white/20">
                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-full p-2 mr-3 sm:mr-4 flex-shrink-0">
                      <Target className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">Prime Location</div>
                      <div className="text-gray-300 text-xs">Heart of the business district</div>
                    </div>
                  </div>
                </div>
                
                {/* Trust Indicator */}
                <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-white/20">
                  <div className="flex items-center justify-center space-x-2 flex-wrap gap-y-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 sm:h-4 sm:w-4 fill-current" />)}
                    </div>
                    <span className="text-white font-semibold text-xs sm:text-sm">4.9/5</span>
                    <span className="text-gray-300 text-xs">Trusted by 2,800+ guests</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
