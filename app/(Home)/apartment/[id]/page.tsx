'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  Star, Square, Users, Eye, Play, ChevronLeft, ChevronRight, X, 
  Bed, Bath, Wifi, Car, UtensilsCrossed, CheckCircle, Shield, Clock, 
  Building, Crown, MapPin, CalendarDays, Maximize2, Home,
  Home as HomeIcon, Sparkles, Car as CarIcon, Dumbbell, Coffee, Waves
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import BookNowButton from '@/components/BookNowButton';

const ApartmentDetailPage = () => {
  const params = useParams();
  const router = useRouter();
  const apartmentId = params.id as string;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Apartment data
  const apartments = {
    '1': {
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
      detailedDescription: "Experience the pinnacle of luxury living in our Genesis and Gilgal Residence 1 penthouse. This stunning 4-bedroom, 3-bathroom apartment spans 180 square meters and offers breathtaking panoramic city views. The open-concept living area features floor-to-ceiling windows, premium finishes, and designer furniture. The gourmet kitchen is equipped with high-end appliances, marble countertops, and a large island perfect for entertaining. Each bedroom offers comfort and privacy, with the master suite featuring a private balcony and luxurious ensuite bathroom. The private terrace provides an outdoor oasis in the heart of the city, perfect for relaxation or entertaining guests.",
      amenities: [
        "Private Balcony", "City Views", "Premium Kitchen", "Concierge Service",
        "Jacuzzi", "Gym Access", "Parking", "WiFi", "Smart TV", "Room Service",
        "Private Terrace", "Marble Bathrooms", "Designer Furniture", "High-Speed Internet"
      ],
      rating: 4.9,
      reviews: 127
    },
    '2': {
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
      detailedDescription: "The ultimate in luxury living awaits in our Genesis and Gilgal Residence 2 penthouse. This magnificent 5-bedroom, 4-bathroom apartment spans 220 square meters and offers unparalleled panoramic city views. The grand living space features soaring ceilings, premium marble finishes, and custom-designed furniture. The state-of-the-art kitchen includes professional-grade appliances, a wine cellar, and a butler's pantry. The master suite is a private sanctuary with a spa-like bathroom, walk-in closet, and private balcony. The pièce de résistance is the private rooftop terrace, complete with outdoor kitchen, dining area, and stunning 360-degree views of the city skyline.",
      amenities: [
        "Private Rooftop Terrace", "Panoramic Views", "Gourmet Kitchen", "24/7 Concierge",
        "Private Spa", "Home Theater", "Wine Cellar", "Valet Parking", "Butler Service", "Helipad Access",
        "Marble Bathrooms", "Custom Furniture", "Professional Kitchen", "Outdoor Kitchen"
      ],
      rating: 5.0,
      reviews: 67
    }
  };

  const apartment = apartments[apartmentId as keyof typeof apartments];

  if (!apartment) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Apartment Not Found</h1>
          <Link href="/" className="text-blue-600 hover:text-blue-700">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % apartment.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + apartment.images.length) % apartment.images.length);
  };

  // Handle scroll for navbar
  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Custom Navigation */}
      <nav className={`fixed top-0 bg-white left-0 right-0 z-50 border-b shadow-lg transition-all duration-300 `}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <Building className={`h-8 w-8 mr-3 transition-colors duration-300 `} />
              <span className={`text-2xl font-bold transition-colors duration-300 `}>Gilgal Residence</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link 
                href="/"
                className={`flex items-center px-4 py-2 rounded-lg transition-all duration-300 `}
              >
                <Home className="h-4 w-4 mr-2" />
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Image Gallery */}
              <div className="relative mb-8">
                <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden">
                  <Image
                    src={apartment.images[currentImageIndex]}
                    alt={apartment.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  
                  {/* Navigation Arrows */}
                  {apartment.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-all duration-200 shadow-lg"
                      >
                        <ChevronLeft className="h-5 w-5 text-gray-700" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-all duration-200 shadow-lg"
                      >
                        <ChevronRight className="h-5 w-5 text-gray-700" />
                      </button>
                    </>
                  )}

                  {/* Image Counter */}
                  <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm rounded-full px-3 py-1 text-white text-sm">
                    {currentImageIndex + 1} / {apartment.images.length}
                  </div>

                  {/* Fullscreen Button */}
                  <button
                    onClick={() => setShowImageModal(true)}
                    className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-all duration-200 shadow-lg"
                  >
                    <Maximize2 className="h-5 w-5 text-gray-700" />
                  </button>
                </div>

                {/* Thumbnail Strip */}
                {apartment.images.length > 1 && (
                  <div className="flex space-x-2 mt-4 overflow-x-auto">
                    {apartment.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`relative w-20 h-16 rounded-lg overflow-hidden flex-shrink-0 ${
                          index === currentImageIndex ? 'ring-2 ring-blue-500' : ''
                        }`}
                      >
                        <Image
                          src={image}
                          alt={`${apartment.name} ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Apartment Details */}
              <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{apartment.name}</h1>
                    <div className="flex items-center text-blue-600 mb-4">
                      <Building className="h-4 w-4 mr-1" />
                      <span className="text-sm font-medium">Premium Apartment</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Square className="h-4 w-4 mr-1" />
                        {apartment.size}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        Up to {apartment.maxGuests} guests
                      </div>
                      <div className="flex items-center">
                        <Bed className="h-4 w-4 mr-1" />
                        {apartment.rooms} bedroom{apartment.rooms > 1 ? 's' : ''}
                      </div>
                      <div className="flex items-center">
                        <Bath className="h-4 w-4 mr-1" />
                        {apartment.bathrooms} bathroom{apartment.bathrooms > 1 ? 's' : ''}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-gray-900">${apartment.price}</div>
                    <div className="text-sm text-gray-600">per night</div>
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed mb-6">{apartment.detailedDescription}</p>

                {/* Amenities */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Luxury Amenities</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {apartment.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center text-gray-700">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        {amenity}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Video Section */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Virtual Tour</h3>
                  <div className="relative h-64 rounded-xl overflow-hidden">
                    <Image
                      src={apartment.images[0]}
                      alt="Virtual Tour"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40"></div>
                    <button
                      onClick={() => setShowVideoModal(true)}
                      className="absolute inset-0 flex items-center justify-center hover:scale-105 transition-transform duration-200"
                    >
                      <div className="bg-white/90 backdrop-blur-sm rounded-full p-4 shadow-2xl">
                        <Play className="h-8 w-8 text-blue-600 ml-1" fill="currentColor" />
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-gray-900 mb-1">${apartment.price}</div>
                  <div className="text-sm text-gray-600">per night</div>
                  <div className="flex items-center justify-center mt-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="ml-2 text-sm font-semibold text-gray-900">{apartment.rating}</span>
                    <span className="ml-1 text-sm text-gray-500">({apartment.reviews} reviews)</span>
                  </div>
                </div>

                <BookNowButton
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center mb-4"
                  roomId={apartment.id.toString()}
                  roomType="apartment"
                >
                  <CalendarDays className="h-5 w-5 mr-2" />
                  Book Now
                </BookNowButton>

                <button
                  onClick={() => setShowVideoModal(true)}
                  className="w-full bg-white border-2 border-blue-600 text-blue-600 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center mb-6"
                >
                  <Play className="h-5 w-5 mr-2" />
                  Virtual Tour
                </button>

                {/* Trust Indicators */}
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Shield className="h-4 w-4 text-green-500 mr-2" />
                    Secure booking
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 text-blue-500 mr-2" />
                    Instant confirmation
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Free cancellation
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-6xl bg-black rounded-2xl overflow-hidden">
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute top-4 right-4 z-10 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
            <video
              src={apartment.videoUrl}
              controls
              autoPlay
              className="w-full aspect-video"
            />
          </div>
        </div>
      )}

      {/* Image Modal */}
      {showImageModal && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-6xl bg-black rounded-2xl overflow-hidden">
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute top-4 right-4 z-10 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
            <div className="relative h-[80vh]">
              <Image
                src={apartment.images[currentImageIndex]}
                alt={apartment.name}
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApartmentDetailPage;
