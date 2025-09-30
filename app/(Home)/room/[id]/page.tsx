'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  Star, Square, Users, Eye, Play, ChevronLeft, ChevronRight, X, 
  Bed, Bath, Wifi, Car, UtensilsCrossed, CheckCircle, Shield, Clock, 
  Building, Crown, MapPin, CalendarDays, ArrowLeft, Maximize2, Home
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import BookNowButton from '@/components/BookNowButton';

const RoomDetailPage = () => {
  const params = useParams();
  const router = useRouter();
  const roomId = params.id as string;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Room data - you can expand this with more rooms
  const rooms = {
    '1': {
      id: 1,
      name: "UMURAGE",
      sourceBuilding: "Genesis and Gilgal Residence 1",
      price: 120,
      images: [
        "/images/genesis1/USP_9584.jpg",
        "/images/genesis1/USP_9589.jpg",
        "/images/genesis1/USP_9590.jpg",
        "/images/genesis1/USP_9591.jpg"
      ],
      videoUrl: "/videos/ggr-main.mp4",
      amenities: ["WiFi", "AC", "Kitchenette", "Private Bathroom", "Smart TV", "Mini Bar"],
      size: "35 sqm",
      maxGuests: 2,
      rating: 4.8,
      reviews: 124,
      rooms: 1,
      bathrooms: 1,
      description: "Modern studio with contemporary design, perfect for solo travelers or couples seeking comfort and style. Features a fully equipped kitchenette, private bathroom, and modern amenities.",
      detailedDescription: "The UMURAGE room offers a perfect blend of comfort and functionality. This modern studio features contemporary design elements with premium finishes. The space includes a comfortable queen-size bed, a fully equipped kitchenette with modern appliances, and a private bathroom with luxury amenities. Large windows provide natural light and city views, while the smart TV and high-speed WiFi ensure entertainment and connectivity. Perfect for business travelers or couples looking for a comfortable stay in the heart of the city."
    },
    '2': {
      id: 2,
      name: "IBWAMI",
      sourceBuilding: "Genesis and Gilgal Residence 1",
      price: 180,
      images: [
        "/images/genesis1/USP_9593.jpg",
        "/images/genesis1/USP_9595.jpg",
        "/images/genesis1/USP_9599.jpg",
        "/images/genesis1/USP_9603.jpg"
      ],
      videoUrl: "/videos/ggr-clip.mp4",
      amenities: ["WiFi", "AC", "Full Kitchen", "Balcony", "Parking", "City View", "Room Service"],
      size: "55 sqm",
      maxGuests: 3,
      rating: 4.9,
      reviews: 89,
      rooms: 1,
      bathrooms: 1,
      description: "Spacious one-bedroom suite with separate living area, ideal for business travelers and small families.",
      detailedDescription: "The IBWAMI suite offers spacious accommodation with separate living and sleeping areas. This one-bedroom suite features a comfortable living room with modern furniture, a fully equipped kitchen, and a private balcony with city views. The bedroom includes a king-size bed with premium linens, while the living area can accommodate an additional guest. Perfect for extended stays or small families seeking comfort and space."
    }
  };

  const room = rooms[roomId as keyof typeof rooms];

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Room Not Found</h1>
          <Link href="/" className="text-blue-600 hover:text-blue-700">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % room.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + room.images.length) % room.images.length);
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
                    src={room.images[currentImageIndex]}
                    alt={room.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  
                  {/* Navigation Arrows */}
                  {room.images.length > 1 && (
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
                    {currentImageIndex + 1} / {room.images.length}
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
                {room.images.length > 1 && (
                  <div className="flex space-x-2 mt-4 overflow-x-auto">
                    {room.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`relative w-20 h-16 rounded-lg overflow-hidden flex-shrink-0 ${
                          index === currentImageIndex ? 'ring-2 ring-blue-500' : ''
                        }`}
                      >
                        <Image
                          src={image}
                          alt={`${room.name} ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Room Details */}
              <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{room.name}</h1>
                    <div className="flex items-center text-blue-600 mb-4">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span className="text-sm font-medium">{room.sourceBuilding}</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Square className="h-4 w-4 mr-1" />
                        {room.size}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        Up to {room.maxGuests} guests
                      </div>
                      <div className="flex items-center">
                        <Bed className="h-4 w-4 mr-1" />
                        {room.rooms} bedroom{room.rooms > 1 ? 's' : ''}
                      </div>
                      <div className="flex items-center">
                        <Bath className="h-4 w-4 mr-1" />
                        {room.bathrooms} bathroom{room.bathrooms > 1 ? 's' : ''}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-gray-900">${room.price}</div>
                    <div className="text-sm text-gray-600">per night</div>
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed mb-6">{room.detailedDescription}</p>

                {/* Amenities */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Amenities</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {room.amenities.map((amenity, index) => (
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
                      src={room.images[0]}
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
                  <div className="text-3xl font-bold text-gray-900 mb-1">${room.price}</div>
                  <div className="text-sm text-gray-600">per night</div>
                  <div className="flex items-center justify-center mt-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="ml-2 text-sm font-semibold text-gray-900">{room.rating}</span>
                    <span className="ml-1 text-sm text-gray-500">({room.reviews} reviews)</span>
                  </div>
                </div>

                <BookNowButton
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center mb-4"
                  roomId={room.id.toString()}
                  roomType="room"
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
              src={room.videoUrl}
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
                src={room.images[currentImageIndex]}
                alt={room.name}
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

export default RoomDetailPage;
