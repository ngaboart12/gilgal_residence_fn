'use client';

import React, { useState } from 'react';
import { Star, Square, Users, Play, ChevronLeft, ChevronRight, X, Bed, Bath, Wifi, Car, UtensilsCrossed, CheckCircle, Shield, Clock, Building, Crown, MapPin } from 'lucide-react';
import BookNowButton from './BookNowButton';
import Image from 'next/image';
import Link from 'next/link';

const RoomsSection: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<{[key: number]: number}>({});

  const rooms = [
    {
      id: 1,
      name: "UMURAGE",
      sourceBuilding: "Genesis and Gilgal Residence 1",
      price: 120,
      images: [
        "/images/genesis1/USP_9591.jpg",
        "/images/genesis1/USP_9593.jpg",
        "/images/genesis1/USP_9595.jpg",
        "/images/genesis1/USP_9599.jpg"
      ],
      videoUrl: "/videos/ggr-main.mp4",
      amenities: ["WiFi", "AC", "Kitchenette", "Private Bathroom", "Smart TV", "Mini Bar"],
      size: "35 sqm",
      maxGuests: 2,
      rating: 4.8,
      reviews: 124,
      rooms: 1,
      bathrooms: 1,
      description: "Modern studio with contemporary design, perfect for solo travelers or couples seeking comfort and style."
    },
    {
      id: 2,
      name: "IBWAMI",
      sourceBuilding: "Genesis and Gilgal Residence 1",
      price: 180,
      images: [
        "/images/genesis1/USP_9603.jpg",
        "/images/genesis1/USP_9612.jpg",
        "/images/genesis1/USP_9617.jpg",
        "/images/genesis1/USP_9631.jpg"
      ],
      videoUrl: "/videos/ggr-clip.mp4",
      amenities: ["WiFi", "AC", "Full Kitchen", "Balcony", "Parking", "City View", "Room Service"],
      size: "55 sqm",
      maxGuests: 3,
      rating: 4.9,
      reviews: 89,
      rooms: 1,
      bathrooms: 1,
      description: "Spacious one-bedroom suite with separate living area, ideal for business travelers and small families."
    },
    {
      id: 3,
      name: "UMURAVA",
      sourceBuilding: "Genesis and Gilgal Residence 2",
      price: 250,
      images: [
        "/images/genesis1/USP_9636.jpg",
        "/images/genesis1/USP_9642.jpg",
        "/images/genesis1/USP_9681.jpg",
        "/images/genesis1/USP_9612.jpg"
      ],
      videoUrl: "/videos/ggr-2.mp4",
      amenities: ["WiFi", "AC", "Full Kitchen", "Balcony", "Parking", "City View", "Concierge", "Spa Access"],
      size: "75 sqm",
      maxGuests: 4,
      rating: 4.9,
      reviews: 156,
      rooms: 2,
      bathrooms: 2,
      description: "Luxurious executive suite with premium amenities, perfect for extended stays and special occasions."
    },
    {
      id: 4,
      name: "Presidential Suite",
      sourceBuilding: "Genesis and Gilgal Residence 2",
      price: 350,
      images: [
        "/images/genesis1/USP_9617.jpg",
        "/images/genesis1/USP_9631.jpg",
        "/images/genesis1/USP_9636.jpg",
        "/images/genesis1/USP_9642.jpg"
      ],
      videoUrl: "/videos/ggr-main.mp4",
      amenities: ["WiFi", "AC", "Premium Kitchen", "Private Terrace", "Valet Parking", "Panoramic Views", "Butler Service", "Spa Access"],
      size: "95 sqm",
      maxGuests: 6,
      rating: 5.0,
      reviews: 67,
      rooms: 3,
      bathrooms: 2,
      description: "Ultra-luxury presidential suite with exclusive amenities and breathtaking views, perfect for VIP guests."
    }
  ];

  const nextImage = (roomId: number) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [roomId]: ((prev[roomId] || 0) + 1) % rooms.find(room => room.id === roomId)?.images.length!
    }));
  };

  const prevImage = (roomId: number) => {
    const room = rooms.find(r => r.id === roomId);
    if (!room) return;
    setCurrentImageIndex(prev => ({
      ...prev,
      [roomId]: ((prev[roomId] || 0) - 1 + room.images.length) % room.images.length
    }));
  };

  return (
    <section id="rooms" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-white via-gray-50/50 to-blue-50/30 relative overflow-hidden">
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
            <Bed className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
            Premium Accommodation
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent px-4">
            Luxury Rooms
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
            Experience unparalleled comfort in our beautifully designed rooms from Genesis and Gilgal Residences, featuring modern amenities and exceptional service
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
          {rooms.map((room) => (
            <div key={room.id} className="group bg-white rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:scale-105 border border-gray-100">
              {/* Enhanced Image Container */}
              <div className="relative h-64 sm:h-72 md:h-80 overflow-hidden">
                <Image 
                  src={room.images[currentImageIndex[room.id] || 0]} 
                  alt={room.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                
                {/* Source Building Badge */}
                <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
                  <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs font-bold shadow-lg flex items-center">
                    <Building className="h-2 w-2 sm:h-3 sm:w-3 mr-1" />
                    {room.sourceBuilding === "Genesis and Gilgal Residence 1" ? "Genesis 1" : "Genesis 2"}
                  </div>
                </div>
                
                {/* Navigation Arrows */}
                {room.images.length > 1 && (
                  <>
                    <button 
                      onClick={() => prevImage(room.id)}
                      className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-1.5 sm:p-2 hover:bg-white transition-all duration-200 shadow-lg opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4 text-gray-700" />
                    </button>
                    <button 
                      onClick={() => nextImage(room.id)}
                      className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-1.5 sm:p-2 hover:bg-white transition-all duration-200 shadow-lg opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 text-gray-700" />
                    </button>
                  </>
                )}

                {/* Image Counter */}
                <div className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-black/70 backdrop-blur-sm rounded-full px-2 py-1 text-white text-xs">
                  {(currentImageIndex[room.id] || 0) + 1} / {room.images.length}
                </div>
                
                {/* Enhanced Price Badge */}
                <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl px-3 py-2 sm:px-4 sm:py-3 shadow-xl border border-white/20">
                  <div className="text-center">
                    <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">${room.price}</div>
                    <div className="text-xs sm:text-sm text-gray-600 font-medium">per night</div>
                    <div className="text-xs text-green-600 font-semibold mt-1">Best Rate</div>
                  </div>
                </div>
                
                {/* Enhanced Rating */}
                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl px-2 py-1.5 sm:px-3 sm:py-2 flex items-center shadow-lg">
                  <Star className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-500 fill-current mr-1" />
                  <span className="text-xs sm:text-sm font-semibold text-gray-900">{room.rating}</span>
                  <span className="text-xs text-gray-600 ml-1">({room.reviews})</span>
                </div>
                
                {/* Enhanced Action Buttons */}
                <div className="absolute top-1/2 right-2 sm:right-3 -translate-y-1/2 flex flex-col space-y-1 sm:space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => setSelectedVideo(room.videoUrl)}
                    className="bg-white/90 backdrop-blur-sm rounded-full p-2 sm:p-3 hover:bg-white transition-all duration-200 shadow-lg hover:shadow-xl group/btn"
                  >
                    <Play className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600 group-hover/btn:text-blue-500 transition-colors" />
                  </button>
                  <Link 
                    href={`/room/${room.id}`}
                    className="bg-white/90 backdrop-blur-sm rounded-full p-2 sm:p-3 hover:bg-white transition-all duration-200 shadow-lg hover:shadow-xl group/btn"
                  >
                    <svg className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600 group-hover/btn:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </Link>
                </div>
              </div>
              
              {/* Enhanced Content */}
              <div className="p-4 sm:p-6">
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{room.name}</h3>
                  
                  {/* Source Building Info */}
                  <div className="flex items-center text-blue-600 mb-2 sm:mb-3">
                    <MapPin className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                    <span className="text-xs sm:text-sm font-medium">{room.sourceBuilding}</span>
                  </div>
                  
                  <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed">{room.description}</p>
                  
                </div>
                
                {/* Enhanced Amenities */}
                <div className="mb-4 sm:mb-6">
                  <h4 className="text-xs sm:text-sm font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                    <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 mr-2" />
                    Premium Amenities
                  </h4>
                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    {room.amenities.slice(0, 3).map((amenity, index) => (
                      <span key={index} className="px-2 py-1 sm:px-3 sm:py-1 bg-blue-50 text-blue-800 text-xs rounded-full font-medium border border-blue-200">
                        {amenity}
                      </span>
                    ))}
                    {room.amenities.length > 3 && (
                      <span className="px-2 py-1 sm:px-3 sm:py-1 bg-gray-50 text-gray-600 text-xs rounded-full font-medium border border-gray-200">
                        +{room.amenities.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
                
                {/* Trust Indicators */}
                <div className="flex items-center justify-between mb-4 sm:mb-6 pt-3 sm:pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-1 sm:space-x-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => <Star key={i} className="h-2 w-2 sm:h-3 sm:w-3 fill-current" />)}
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-gray-900">{room.rating}</span>
                    <span className="text-xs text-gray-500">({room.reviews})</span>
                  </div>
                  <div className="flex items-center text-xs text-gray-500">
                    <Shield className="h-2 w-2 sm:h-3 sm:w-3 mr-1" />
                    Secure
                  </div>
                </div>
                
                {/* Enhanced Book Button */}
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <Link 
                    href={`/room/${room.id}`}
                    className="flex-1 bg-white border-2 border-blue-600 text-blue-600 py-2.5 sm:py-3 rounded-lg sm:rounded-xl font-semibold text-sm hover:bg-blue-50 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-1 flex items-center justify-center group/btn"
                  >
                    View Details
                  </Link>
                  <BookNowButton 
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2.5 sm:py-3 rounded-lg sm:rounded-xl font-semibold text-sm hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-1 flex items-center justify-center group/btn" 
                    roomId={room.id.toString()} 
                    roomType="room" 
                  >
                    <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                    Book Now
                  </BookNowButton>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-12 sm:mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4">Ready to Book Your Stay?</h3>
              <p className="text-sm sm:text-base lg:text-lg text-blue-100 mb-4 sm:mb-6 max-w-2xl mx-auto px-4">
                Choose from our premium rooms located in Genesis and Gilgal Residences, each designed for ultimate comfort and luxury
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <BookNowButton className="bg-white text-blue-600 px-6 py-2.5 sm:px-8 sm:py-3 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1" roomId="1" roomType="room" />
                <button className="bg-transparent border-2 border-white text-white px-6 py-2.5 sm:px-8 sm:py-3 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base hover:bg-white/10 transition-all duration-200">
                  View All Rooms
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-3 sm:p-4">
          <div className="relative w-full max-w-4xl bg-black rounded-xl sm:rounded-2xl overflow-hidden">
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 rounded-full p-2"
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

export default RoomsSection;
