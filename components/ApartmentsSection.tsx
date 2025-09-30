'use client';

import React, { useState } from 'react';
import { Building, Crown, Share, Bed, Bath, Users, Square, CalendarDays, CheckCircle, Star, Shield, Sparkles, Play, ChevronLeft, ChevronRight, X, Wifi, Car, UtensilsCrossed } from 'lucide-react';
import BookNowButton from './BookNowButton';
import Image from 'next/image';
import Link from 'next/link';

const ApartmentsSection: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<{[key: number]: number}>({});

  const apartmentOptions = [
    {
      id: 1,
      name: "Genesis and Gilgal Residence 1",
      price: 450,
      images: [
        "/images/genesis1/USP_9612.jpg",
        "/images/genesis1/USP_9614.jpg",
        "/images/genesis1/USP_9617.jpg",
        "/images/genesis1/USP_9631.jpg",
        "/images/genesis1/USP_9636.jpg"
      ],
      videoUrl: "/videos/ggr-main.mp4",
      rooms: 4,
      bathrooms: 3,
      size: "180 sqm",
      maxGuests: 8,
      description: "Premium penthouse with panoramic city views, private terrace, and luxury finishes. The ultimate in urban living with modern amenities and stunning architecture.",
      amenities: [
        "Private Balcony", "City Views", "Premium Kitchen", "Concierge Service",
        "Jacuzzi", "Gym Access", "Parking", "WiFi", "Smart TV", "Room Service"
      ]
    },
    {
      id: 2,
      name: "Genesis and Gilgal Residence 2",
      price: 650,
      images: [
        "https://images.unsplash.com/photo-1522706397536-e28097776f7d?w=800&h=600&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1592928303000-807873a55468?w=800&h=600&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&h=600&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&crop=center"
      ],
      videoUrl: "/videos/ggr-2.mp4",
      rooms: 5,
      bathrooms: 4,
      size: "220 sqm",
      maxGuests: 10,
      description: "Ultra-luxury penthouse with breathtaking panoramic views, private rooftop terrace, and world-class amenities. Perfect for discerning guests seeking the finest accommodation.",
      amenities: [
        "Private Rooftop Terrace", "Panoramic Views", "Gourmet Kitchen", "24/7 Concierge",
        "Private Spa", "Home Theater", "Wine Cellar", "Valet Parking", "Butler Service", "Helipad Access"
      ]
    }
  ];

  const nextImage = (apartmentId: number) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [apartmentId]: ((prev[apartmentId] || 0) + 1) % apartmentOptions.find(apt => apt.id === apartmentId)?.images.length!
    }));
  };

  const prevImage = (apartmentId: number) => {
    const apartment = apartmentOptions.find(apt => apt.id === apartmentId);
    if (!apartment) return;
    setCurrentImageIndex(prev => ({
      ...prev,
      [apartmentId]: ((prev[apartmentId] || 0) - 1 + apartment.images.length) % apartment.images.length
    }));
  };

  return (
    <section id="apartments" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-blue-100 text-blue-800 rounded-full text-xs sm:text-sm font-semibold mb-4 sm:mb-6">
            <Building className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
            Premium Living Spaces
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent px-4">
            Genesis & Gilgal Residences
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
            Experience unparalleled luxury in our premium Genesis apartments, featuring world-class amenities, stunning city views, and exceptional service
          </p>
        </div>
        
        <div className="space-y-16 sm:space-y-20 lg:space-y-24">
          {apartmentOptions.map((apartment, index) => (
            <div
              key={apartment.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Image Section */}
              <div className={`relative ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="relative h-80 sm:h-96 lg:h-[500px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src={apartment.images[currentImageIndex[apartment.id] || 0]}
                    alt={apartment.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  
                  {/* Navigation Arrows */}
                  {apartment.images.length > 1 && (
                    <>
                      <button
                        onClick={() => prevImage(apartment.id)}
                        className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 sm:p-3 hover:bg-white transition-all duration-200 shadow-lg"
                      >
                        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" />
                      </button>
                      <button
                        onClick={() => nextImage(apartment.id)}
                        className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 sm:p-3 hover:bg-white transition-all duration-200 shadow-lg"
                      >
                        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" />
                      </button>
                    </>
                  )}

                  {/* Image Counter */}
                  <div className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-black/70 backdrop-blur-sm rounded-full px-2 py-1 sm:px-3 sm:py-1 text-white text-xs sm:text-sm">
                    {(currentImageIndex[apartment.id] || 0) + 1} / {apartment.images.length}
                  </div>

                  {/* Price Badge */}
                  <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl px-3 py-2 sm:px-4 sm:py-3 shadow-xl">
                    <div className="text-center">
                      <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">${apartment.price}</div>
                      <div className="text-xs sm:text-sm text-gray-600">per night</div>
                    </div>
                  </div>
                </div>

                {/* Thumbnail Strip */}
                {apartment.images.length > 1 && (
                  <div className="flex space-x-2 mt-3 sm:mt-4 overflow-x-auto">
                    {apartment.images.map((image, imgIndex) => (
                      <button
                        key={imgIndex}
                        onClick={() => setCurrentImageIndex(prev => ({ ...prev, [apartment.id]: imgIndex }))}
                        className={`relative w-12 h-8 sm:w-16 sm:h-12 rounded-lg overflow-hidden flex-shrink-0 ${
                          (currentImageIndex[apartment.id] || 0) === imgIndex ? 'ring-2 ring-blue-500' : ''
                        }`}
                      >
                        <Image
                          src={image}
                          alt={`${apartment.name} ${imgIndex + 1}`}
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Content Section */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xl border border-white/20">
                  {/* Header */}
                  <div className="mb-4 sm:mb-6">
                    <div className="flex items-center mb-3 sm:mb-4">
                      <Crown className="h-5 w-5 sm:h-6 sm:w-6 text-amber-500 mr-2" />
                      <span className="text-xs sm:text-sm font-semibold text-amber-600 uppercase tracking-wide">
                        Premium Apartment
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                      {apartment.name}
                    </h3>
                    <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed">
                      {apartment.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
                    <div className="flex items-center text-gray-700">
                      <Square className="h-3 w-3 sm:h-4 sm:w-4 text-blue-500 mr-2" />
                      <span className="text-xs sm:text-sm font-medium">{apartment.size}</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Users className="h-3 w-3 sm:h-4 sm:w-4 text-blue-500 mr-2" />
                      <span className="text-xs sm:text-sm font-medium">Up to {apartment.maxGuests} guests</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Bed className="h-3 w-3 sm:h-4 sm:w-4 text-blue-500 mr-2" />
                      <span className="text-xs sm:text-sm font-medium">{apartment.rooms} bedrooms</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Bath className="h-3 w-3 sm:h-4 sm:w-4 text-blue-500 mr-2" />
                      <span className="text-xs sm:text-sm font-medium">{apartment.bathrooms} bathrooms</span>
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="mb-6 sm:mb-8">
                    <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center">
                      <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-purple-500 mr-2" />
                      Luxury Amenities
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {apartment.amenities.slice(0, 6).map((amenity, amenityIndex) => (
                        <div key={amenityIndex} className="flex items-center text-gray-700">
                          <CheckCircle className="h-2 w-2 sm:h-3 sm:w-3 text-green-500 mr-2" />
                          <span className="text-xs sm:text-sm">{amenity}</span>
                        </div>
                      ))}
                    </div>
                    {apartment.amenities.length > 6 && (
                      <p className="text-xs sm:text-sm text-gray-500 mt-2">
                        +{apartment.amenities.length - 6} more amenities
                      </p>
                    )}
                  </div>
                  
                  {/* Enhanced Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Link 
                      href={`/apartment/${apartment.id}`}
                      className="flex-1 bg-white border border-blue-600 text-blue-600 py-2 px-3 sm:px-4 rounded-lg text-xs sm:text-sm font-medium hover:bg-blue-50 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center"
                    >
                      View Details
                    </Link>
                    <BookNowButton 
                      className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2 px-3 sm:px-4 rounded-lg text-xs sm:text-sm font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center" 
                      roomId={apartment.id.toString()} 
                      roomType="apartment" 
                    />
                    <button 
                      onClick={() => setSelectedVideo(apartment.videoUrl)}
                      className="flex-1 bg-white border border-blue-600 text-blue-600 py-2 px-3 sm:px-4 rounded-lg text-xs sm:text-sm font-medium hover:bg-blue-50 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center"
                    >
                      <Play className="h-3 w-3 mr-1" />
                      Virtual Tour
                    </button>
                  </div>

                  {/* Trust Indicators */}                  
                  <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-gray-200">
                    <div className="flex items-center space-x-1 sm:space-x-2">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 sm:h-4 sm:w-4 fill-current" />)}
                      </div>
                      <span className="text-xs sm:text-sm font-semibold text-gray-900">4.9</span>
                      <span className="text-xs sm:text-sm text-gray-500">(127 reviews)</span>
                    </div>
                    <div className="flex items-center text-xs sm:text-sm text-gray-500">
                      <Shield className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                      Secure Booking
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-12 sm:mt-16 lg:mt-20 text-center">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl sm:rounded-3xl p-8 sm:p-10 lg:p-12 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">Ready for Luxury Living?</h3>
              <p className="text-base sm:text-lg lg:text-xl text-purple-100 mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
                Experience the pinnacle of urban luxury in our Genesis & Gilgal Residences. Book your stay today and discover what makes us extraordinary.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <BookNowButton className="bg-white text-purple-600 px-6 py-3 sm:px-8 sm:py-4 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base lg:text-lg hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1" roomId="1" roomType="apartment" />
                <button className="bg-transparent border-2 border-white text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base lg:text-lg hover:bg-white/10 transition-all duration-200">
                  View All Apartments
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-3 sm:p-4">
          <div className="relative w-full max-w-6xl bg-black rounded-xl sm:rounded-2xl overflow-hidden">
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
            >
              <X className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
            <video
              src={selectedVideo}
              controls
              autoPlay
              className="w-full aspect-video"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default ApartmentsSection;
