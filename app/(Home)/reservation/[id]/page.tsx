'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CalendarDays, Users, CreditCard, MapPin, Star, CheckCircle, ArrowLeft, Clock, Shield, Bed, Bath, Square, Play, ChevronLeft, ChevronRight, X, Building, Home } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const ReservationPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get('id');
  const type = searchParams.get('type') || 'room';

  const [currentStep, setCurrentStep] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 1,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: '',
    paymentMethod: 'credit'
  });

  // Enhanced room/apartment data with multiple images and video
  const selectedRoom = {
    id: id || '1',
    name: type === 'apartment' ? 'Luxury Penthouse' : 'Deluxe Studio',
    type: type,
    price: type === 'apartment' ? 450 : 120,
    images: type === 'apartment' 
      ? [
          "/images/genesis1/USP_9612.jpg",
          "/images/genesis1/USP_9614.jpg",
          "/images/genesis1/USP_9617.jpg",
          "/images/genesis1/USP_9631.jpg",
          "/images/genesis1/USP_9636.jpg"
        ]
      : [
          "/images/genesis1/USP_9584.jpg",
          "/images/genesis1/USP_9589.jpg",
          "/images/genesis1/USP_9590.jpg",
          "/images/genesis1/USP_9591.jpg"
        ],
    videoUrl: type === 'apartment' 
      ? "/videos/ggr-main.mp4"
      : "/videos/ggr-main.mp4",
    amenities: type === 'apartment' 
      ? ['WiFi', 'AC', 'Full Kitchen', 'Balcony', 'Parking', 'City View', 'Private Terrace', 'Jacuzzi', 'Gym Access']
      : ['WiFi', 'AC', 'Kitchenette', 'Private Bathroom', 'Smart TV', 'Mini Bar'],
    size: type === 'apartment' ? '180 sqm' : '35 sqm',
    maxGuests: type === 'apartment' ? 8 : 2,
    rating: 4.9,
    reviews: 127,
    rooms: type === 'apartment' ? 4 : 1,
    bathrooms: type === 'apartment' ? 3 : 1
  };

  const calculateNights = () => {
    if (formData.checkIn && formData.checkOut) {
      const checkIn = new Date(formData.checkIn);
      const checkOut = new Date(formData.checkOut);
      const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }
    return 0;
  };

  const calculateTotal = () => {
    const nights = calculateNights();
    const subtotal = selectedRoom.price * nights;
    const taxes = subtotal * 0.12;
    const serviceFee = subtotal * 0.05;
    return {
      subtotal,
      taxes,
      serviceFee,
      total: subtotal + taxes + serviceFee
    };
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Reservation submitted:', formData);
    alert('Reservation submitted successfully!');
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.checkIn && formData.checkOut && formData.guests > 0;
      case 2:
        return formData.firstName && formData.lastName && formData.email && formData.phone;
      case 3:
        return true;
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (isStepValid(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % selectedRoom.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + selectedRoom.images.length) % selectedRoom.images.length);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Custom Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b shadow-lg transition-all duration-300 bg-white border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <Building className="h-8 w-8 mr-3 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">Gilgal Residence</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link 
                href="/"
                className="flex items-center px-4 py-2 rounded-lg transition-all duration-300 text-gray-700 hover:text-blue-600 hover:bg-blue-50"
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
            {/* Property Details */}
            <div className="lg:col-span-1">
              <Card className="sticky top-8 shadow-xl border-0 bg-white/80 backdrop-blur-sm">
                <div className="relative h-64 rounded-t-xl overflow-hidden">
                  <Image
                    src={selectedRoom.images[currentImageIndex]}
                    alt={selectedRoom.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  
                  {/* Navigation Arrows */}
                  {selectedRoom.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-1 hover:bg-white transition-all duration-200"
                      >
                        <ChevronLeft className="h-4 w-4 text-gray-700" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-1 hover:bg-white transition-all duration-200"
                      >
                        <ChevronRight className="h-4 w-4 text-gray-700" />
                      </button>
                    </>
                  )}

                  {/* Image Counter */}
                  <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm rounded-full px-2 py-1 text-white text-xs">
                    {currentImageIndex + 1} / {selectedRoom.images.length}
                  </div>

                  {/* Play Button */}
                  <button
                    onClick={() => setShowVideoModal(true)}
                    className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-all duration-200"
                  >
                    <Play className="h-4 w-4 text-gray-700" />
                  </button>
                </div>

                <CardContent className="p-6">
                  <div className="mb-4">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedRoom.name}</h2>
                    <div className="flex items-center text-blue-600 mb-3">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span className="text-sm font-medium">
                        {type === 'apartment' ? 'Premium Apartment' : 'Luxury Room'}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center">
                        <Square className="h-4 w-4 mr-1" />
                        {selectedRoom.size}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {selectedRoom.maxGuests} guests
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Bed className="h-4 w-4 mr-1" />
                        {selectedRoom.rooms} bed{selectedRoom.rooms > 1 ? 's' : ''}
                      </div>
                      <div className="flex items-center">
                        <Bath className="h-4 w-4 mr-1" />
                        {selectedRoom.bathrooms} bath{selectedRoom.bathrooms > 1 ? 's' : ''}
                      </div>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="border-t pt-4 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-gray-900">${selectedRoom.price}</span>
                      <span className="text-sm text-gray-600">per night</span>
                    </div>
                    <div className="flex items-center mt-2">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                      </div>
                      <span className="ml-2 text-sm font-semibold text-gray-900">{selectedRoom.rating}</span>
                      <span className="ml-1 text-sm text-gray-500">({selectedRoom.reviews} reviews)</span>
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="border-t pt-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Amenities</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedRoom.amenities.slice(0, 6).map((amenity, index) => (
                        <div key={index} className="flex items-center text-gray-700">
                          <CheckCircle className="h-3 w-3 text-green-500 mr-1" />
                          <span className="text-xs">{amenity}</span>
                        </div>
                      ))}
                    </div>
                    {selectedRoom.amenities.length > 6 && (
                      <p className="text-xs text-gray-500 mt-2">
                        +{selectedRoom.amenities.length - 6} more amenities
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Booking Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl font-bold text-gray-900">Complete Your Booking</CardTitle>
                      <CardDescription className="text-gray-600 mt-1">
                        Secure your stay at {selectedRoom.name}
                      </CardDescription>
                    </div>
                    <Badge variant="outline" className="text-blue-600 border-blue-200">
                      Step {currentStep} of 3
                    </Badge>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="mt-4">
                    <Progress value={(currentStep / 3) * 100} className="h-2" />
                  </div>
                </CardHeader>

                <CardContent className="p-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Step 1: Dates & Guests */}
                    {currentStep === 1 && (
                      <div className="space-y-6">
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                          <CalendarDays className="h-5 w-5 mr-2 text-blue-600" />
                          Select Dates & Guests
                        </h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="checkIn">Check-in Date</Label>
                            <Input
                              id="checkIn"
                              name="checkIn"
                              type="date"
                              value={formData.checkIn}
                              onChange={handleInputChange}
                              className="mt-1"
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="checkOut">Check-out Date</Label>
                            <Input
                              id="checkOut"
                              name="checkOut"
                              type="date"
                              value={formData.checkOut}
                              onChange={handleInputChange}
                              className="mt-1"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="guests">Number of Guests</Label>
                          <Select
                            value={formData.guests.toString()}
                            onValueChange={(value) => handleSelectChange('guests', value)}
                          >
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select guests" />
                            </SelectTrigger>
                            <SelectContent>
                              {[...Array(selectedRoom.maxGuests)].map((_, i) => (
                                <SelectItem key={i + 1} value={(i + 1).toString()}>
                                  {i + 1} Guest{i + 1 > 1 ? 's' : ''}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Price Summary */}
                        {formData.checkIn && formData.checkOut && (
                          <div className="bg-blue-50 rounded-lg p-4">
                            <h4 className="font-semibold text-gray-900 mb-2">Price Summary</h4>
                            <div className="space-y-1 text-sm">
                              <div className="flex justify-between">
                                <span>${selectedRoom.price} × {calculateNights()} nights</span>
                                <span>${calculateTotal().subtotal}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Taxes</span>
                                <span>${calculateTotal().taxes.toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Service fee</span>
                                <span>${calculateTotal().serviceFee.toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between font-semibold border-t pt-1">
                                <span>Total</span>
                                <span>${calculateTotal().total.toFixed(2)}</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Step 2: Guest Information */}
                    {currentStep === 2 && (
                      <div className="space-y-6">
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                          <Users className="h-5 w-5 mr-2 text-blue-600" />
                          Guest Information
                        </h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="firstName">First Name</Label>
                            <Input
                              id="firstName"
                              name="firstName"
                              value={formData.firstName}
                              onChange={handleInputChange}
                              className="mt-1"
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="lastName">Last Name</Label>
                            <Input
                              id="lastName"
                              name="lastName"
                              value={formData.lastName}
                              onChange={handleInputChange}
                              className="mt-1"
                              required
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="email">Email Address</Label>
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              className="mt-1"
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input
                              id="phone"
                              name="phone"
                              type="tel"
                              value={formData.phone}
                              onChange={handleInputChange}
                              className="mt-1"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="specialRequests">Special Requests (Optional)</Label>
                          <Textarea
                            id="specialRequests"
                            name="specialRequests"
                            value={formData.specialRequests}
                            onChange={handleInputChange}
                            className="mt-1"
                            rows={3}
                            placeholder="Any special requests or notes..."
                          />
                        </div>
                      </div>
                    )}

                    {/* Step 3: Payment */}
                    {currentStep === 3 && (
                      <div className="space-y-6">
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                          <CreditCard className="h-5 w-5 mr-2 text-blue-600" />
                          Payment Information
                        </h3>
                        
                        <div>
                          <Label htmlFor="paymentMethod">Payment Method</Label>
                          <Select
                            value={formData.paymentMethod}
                            onValueChange={(value) => handleSelectChange('paymentMethod', value)}
                          >
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select payment method" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="credit">Credit Card</SelectItem>
                              <SelectItem value="debit">Debit Card</SelectItem>
                              <SelectItem value="paypal">PayPal</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Final Summary */}
                        <div className="bg-gray-50 rounded-lg p-4">
                          <h4 className="font-semibold text-gray-900 mb-3">Booking Summary</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Property:</span>
                              <span className="font-medium">{selectedRoom.name}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Check-in:</span>
                              <span>{formData.checkIn}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Check-out:</span>
                              <span>{formData.checkOut}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Guests:</span>
                              <span>{formData.guests}</span>
                            </div>
                            <div className="flex justify-between font-semibold border-t pt-2">
                              <span>Total:</span>
                              <span>${calculateTotal().total.toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex justify-between pt-6 border-t">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={prevStep}
                        disabled={currentStep === 1}
                        className="flex items-center"
                      >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Previous
                      </Button>
                      
                      {currentStep < 3 ? (
                        <Button
                          type="button"
                          onClick={nextStep}
                          disabled={!isStepValid(currentStep)}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          Next Step
                        </Button>
                      ) : (
                        <Button
                          type="submit"
                          className="bg-green-600 hover:bg-green-700"
                        >
                          Complete Booking
                        </Button>
                      )}
                    </div>
                  </form>
                </CardContent>
              </Card>

            {/* Trust Indicators */}
            <Card className="mt-4 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="pt-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="flex flex-col items-center">
                    <Shield className="h-5 w-5 text-green-500 mb-1" />
                    <span className="text-xs text-gray-600">Secure booking</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Clock className="h-5 w-5 text-blue-500 mb-1" />
                    <span className="text-xs text-gray-600">Instant confirmation</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mb-1" />
                    <span className="text-xs text-gray-600">Free cancellation</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowVideoModal(false)}
              className="absolute top-4 right-4 z-10 bg-white/20 backdrop-blur-sm text-white hover:bg-white/30"
            >
              <X className="h-4 w-4" />
            </Button>
            <video
              src={selectedRoom.videoUrl}
              controls
              autoPlay
              className="w-full aspect-video"
            />
          </div>
        </div>
      )}
    </div>    </div>
  );
};

export default ReservationPage;
