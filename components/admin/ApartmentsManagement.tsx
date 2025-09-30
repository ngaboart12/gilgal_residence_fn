'use client';

import React, { useState } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Upload, 
  Image as ImageIcon,
  Video,
  Bed,
  Bath,
  Square,
  Wifi,
  Car,
  UtensilsCrossed,
  CheckCircle,
  XCircle,
  Building,
  Users
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

interface NewApartment {
  name: string;
  type: string;
  price: string;
  size: string;
  maxGuests: string;
  rooms: string;
  bathrooms: string;
  apartmentNumber: string;
  amenities: string[];
  description: string;
  features: string[];
}
const ApartmentsManagement = () => {
  const [showAddApartment, setShowAddApartment] = useState(false);
  const [editingApartment, setEditingApartment] = useState(null);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<File | null>(null);

  const [apartments, setApartments] = useState([
    {
      id: 1,
      name: 'Luxury Penthouse',
      type: 'apartment',
      price: 450,
      size: '180 sqm',
      maxGuests: 8,
      rooms: 4,
      bathrooms: 3,
      apartmentNumber: '201',
      amenities: ['WiFi', 'AC', 'Full Kitchen', 'Balcony', 'Parking', 'City View', 'Private Terrace', 'Jacuzzi', 'Gym Access'],
      status: 'available',
      images: [
        'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop'
      ],
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      description: 'A luxurious penthouse with panoramic city views, premium amenities, and spacious living areas perfect for families or groups.',
      features: ['Panoramic City View', 'Private Terrace', 'Full Kitchen', 'Jacuzzi', 'Gym Access', 'Concierge Service']
    },
    {
      id: 2,
      name: 'Executive Suite',
      type: 'apartment',
      price: 320,
      size: '120 sqm',
      maxGuests: 6,
      rooms: 3,
      bathrooms: 2,
      apartmentNumber: '301',
      amenities: ['WiFi', 'AC', 'Full Kitchen', 'Balcony', 'Parking', 'City View', 'Smart TV', 'Room Service'],
      status: 'available',
      images: [
        'https://images.unsplash.com/photo-1522706397536-e28097776f7d?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1592928303000-807873a55468?w=400&h=300&fit=crop'
      ],
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      description: 'Spacious executive suite with modern amenities and comfortable living spaces for business travelers and families.',
      features: ['City View', 'Full Kitchen', 'Smart TV', 'Room Service', 'Business Center Access']
    }
  ]);

  const [newApartment, setNewApartment] = useState<NewApartment>({
    name: '',
    type: 'apartment',
    price: '',
    size: '',
    maxGuests: '',
    rooms: '',
    bathrooms: '',
    apartmentNumber: '',
    amenities: [] as string[],
    description: '',
    features: [] as string[]
  });

  const availableAmenities = [
    'WiFi', 'AC', 'Full Kitchen', 'Balcony', 'Parking', 'City View', 'Private Terrace', 
    'Jacuzzi', 'Gym Access', 'Smart TV', 'Room Service', 'Concierge Service', 'Business Center',
    'Laundry Service', 'Daily Housekeeping', 'Mini Bar', 'Wine Cellar', 'Home Theater'
  ];

  const handleAddApartment = (e: React.FormEvent) => {
    e.preventDefault();
    const apartmentData = {
      id: apartments.length + 1,
      ...newApartment,
      price: parseInt(newApartment.price),
      maxGuests: parseInt(newApartment.maxGuests),
      rooms: parseInt(newApartment.rooms),
      bathrooms: parseInt(newApartment.bathrooms),
      status: 'available',
      images: selectedImages.length > 0 ? [] : ['https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&h=300&fit=crop'],
      videoUrl: selectedVideo ? URL.createObjectURL(selectedVideo) : 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
    };
    setApartments([...apartments, apartmentData]);
    setNewApartment({ name: '', type: 'apartment', price: '', size: '', maxGuests: '', rooms: '', bathrooms: '', apartmentNumber: '', amenities: [] as string[], description: '', features: [] as string[] });
    setSelectedImages([]);
    setSelectedVideo(null);
    setShowAddApartment(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedImages(Array.from(e.target.files));
    }
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedVideo(e.target.files[0]);
    }
  };

  const toggleAmenity = (amenity: string) => {
    setNewApartment(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const getStatusColor = (status: string) => {
    return status === 'available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Apartment Management</h1>
          <p className="text-gray-600">Manage apartments, upload photos and videos, set pricing and amenities</p>
        </div>
        <Button onClick={() => setShowAddApartment(true)} className="flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Add New Apartment</span>
        </Button>
      </div>

      {/* Apartments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {apartments.map((apartment) => (
          <Card key={apartment.id} className="shadow-lg overflow-hidden">
            <div className="relative h-64">
              <Image
                src={apartment.images[0]}
                alt={apartment.name}
                fill
                className="object-cover"
              />
              <div className="absolute top-4 right-4">
                <Badge className={getStatusColor(apartment.status)}>
                  {apartment.status}
                </Badge>
              </div>
              <div className="absolute top-4 left-4">
                <Badge variant="secondary" className="bg-white/90 text-gray-900">
                  Apt {apartment.apartmentNumber}
                </Badge>
              </div>
            </div>
            
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{apartment.name}</CardTitle>
                  <CardDescription className="flex items-center mt-1">
                    <Square className="h-4 w-4 mr-1" />
                    {apartment.size} • {apartment.maxGuests} guests
                  </CardDescription>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">${apartment.price}</p>
                  <p className="text-sm text-gray-500">per night</p>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="pt-0">
              <p className="text-sm text-gray-600 mb-4">{apartment.description}</p>
              
              {/* Room Details */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg mx-auto mb-1">
                    <Bed className="h-4 w-4 text-blue-600" />
                  </div>
                  <p className="text-xs text-gray-600">Rooms</p>
                  <p className="text-sm font-semibold">{apartment.rooms}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-lg mx-auto mb-1">
                    <Bath className="h-4 w-4 text-green-600" />
                  </div>
                  <p className="text-xs text-gray-600">Baths</p>
                  <p className="text-sm font-semibold">{apartment.bathrooms}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center w-8 h-8 bg-purple-100 rounded-lg mx-auto mb-1">
                    <Users className="h-4 w-4 text-purple-600" />
                  </div>
                  <p className="text-xs text-gray-600">Guests</p>
                  <p className="text-sm font-semibold">{apartment.maxGuests}</p>
                </div>
              </div>
              
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Amenities:</p>
                <div className="flex flex-wrap gap-1">
                  {apartment.amenities.slice(0, 4).map((amenity, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {amenity}
                    </Badge>
                  ))}
                  {apartment.amenities.length > 4 && (
                    <Badge variant="secondary" className="text-xs">
                      +{apartment.amenities.length - 4} more
                    </Badge>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <ImageIcon className="h-4 w-4 mr-1" />
                    <span>{apartment.images.length} photos</span>
                  </div>
                  <div className="flex items-center">
                    <Video className="h-4 w-4 mr-1" />
                    <span>Video tour</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-2">
                <Button size="sm" variant="outline" className="flex-1">
                  <Edit className="h-4 w-4 mr-1" />
                  Edit
                </Button>
                <Button size="sm" variant="outline" className="flex-1">
                  <Eye className="h-4 w-4 mr-1" />
                  View
                </Button>
                <Button size="sm" variant="outline">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Apartment Modal */}
      {showAddApartment && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Add New Apartment</CardTitle>
              <CardDescription>Create a new apartment with photos, videos, and premium amenities</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddApartment} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="apartmentName">Apartment Name</Label>
                    <Input
                      id="apartmentName"
                      value={newApartment.name}
                      onChange={(e) => setNewApartment({ ...newApartment, name: e.target.value })}
                      placeholder="e.g., Luxury Penthouse"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="apartmentNumber">Apartment Number</Label>
                    <Input
                      id="apartmentNumber"
                      value={newApartment.apartmentNumber}
                      onChange={(e) => setNewApartment({ ...newApartment, apartmentNumber: e.target.value })}
                      placeholder="e.g., 201"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="apartmentPrice">Price per Night ($)</Label>
                    <Input
                      id="apartmentPrice"
                      type="number"
                      value={newApartment.price}
                      onChange={(e) => setNewApartment({ ...newApartment, price: e.target.value })}
                      placeholder="450"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="apartmentSize">Size (sqm)</Label>
                    <Input
                      id="apartmentSize"
                      value={newApartment.size}
                      onChange={(e) => setNewApartment({ ...newApartment, size: e.target.value })}
                      placeholder="180"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="apartmentRooms">Rooms</Label>
                    <Input
                      id="apartmentRooms"
                      type="number"
                      value={newApartment.rooms}
                      onChange={(e) => setNewApartment({ ...newApartment, rooms: e.target.value })}
                      placeholder="4"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="apartmentBathrooms">Bathrooms</Label>
                    <Input
                      id="apartmentBathrooms"
                      type="number"
                      value={newApartment.bathrooms}
                      onChange={(e) => setNewApartment({ ...newApartment, bathrooms: e.target.value })}
                      placeholder="3"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="maxGuests">Max Guests</Label>
                  <Input
                    id="maxGuests"
                    type="number"
                    value={newApartment.maxGuests}
                    onChange={(e) => setNewApartment({ ...newApartment, maxGuests: e.target.value })}
                    placeholder="8"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="apartmentDescription">Description</Label>
                  <Textarea
                    id="apartmentDescription"
                    value={newApartment.description}
                    onChange={(e) => setNewApartment({ ...newApartment, description: e.target.value })}
                    placeholder="Describe the apartment features and amenities..."
                    rows={3}
                  />
                </div>

                {/* Photo Upload */}
                <div className="space-y-2">
                  <Label>Apartment Photos</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-sm text-gray-600 mb-2">Upload apartment photos</p>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="apartment-image-upload"
                    />
                    <label htmlFor="apartment-image-upload">
                      <Button type="button" variant="outline" className="cursor-pointer">
                        <Upload className="h-4 w-4 mr-2" />
                        Choose Photos
                      </Button>
                    </label>
                    {selectedImages.length > 0 && (
                      <p className="text-sm text-green-600 mt-2">
                        {selectedImages.length} photo(s) selected
                      </p>
                    )}
                  </div>
                </div>

                {/* Video Upload */}
                <div className="space-y-2">
                  <Label>Apartment Video Tour</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Video className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-sm text-gray-600 mb-2">Upload apartment video tour</p>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={handleVideoUpload}
                      className="hidden"
                      id="apartment-video-upload"
                    />
                    <label htmlFor="apartment-video-upload">
                      <Button type="button" variant="outline" className="cursor-pointer">
                        <Upload className="h-4 w-4 mr-2" />
                        Choose Video
                      </Button>
                    </label>
                    {selectedVideo && (
                      <p className="text-sm text-green-600 mt-2">
                        {selectedVideo.name} selected
                      </p>
                    )}
                  </div>
                </div>

                {/* Amenities Selection */}
                <div className="space-y-2">
                  <Label>Premium Amenities</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {availableAmenities.map((amenity) => (
                      <button
                        key={amenity}
                        type="button"
                        onClick={() => toggleAmenity(amenity)}
                        className={`flex items-center space-x-2 p-2 rounded-lg border text-sm transition-colors ${
                          newApartment.amenities.includes(amenity)
                            ? 'bg-blue-50 border-blue-200 text-blue-700'
                            : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {newApartment.amenities.includes(amenity) ? (
                          <CheckCircle className="h-4 w-4 text-blue-600" />
                        ) : (
                          <XCircle className="h-4 w-4 text-gray-400" />
                        )}
                        <span>{amenity}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-3 pt-4">
                  <Button type="submit" className="flex-1">Create Apartment</Button>
                  <Button type="button" variant="outline" onClick={() => setShowAddApartment(false)} className="flex-1">
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ApartmentsManagement;
