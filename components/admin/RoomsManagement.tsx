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
  XCircle
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

const RoomsManagement = () => {

interface NewRoom {
  name: string;
  type: string;
  price: string;
  size: string;
  maxGuests: string;
  roomNumber: string;
  amenities: string[];
  description: string;
  features: string[];
}
interface NewRoom {
  name: string;
  type: string;
  price: string;
  size: string;
  maxGuests: string;
  roomNumber: string;
  amenities: string[];
  description: string;
  features: string[];
}  const [showAddRoom, setShowAddRoom] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<File | null>(null);

  const [rooms, setRooms] = useState([
    {
      id: 1,
      name: 'Deluxe Studio',
      type: 'room',
      price: 120,
      size: '35 sqm',
      maxGuests: 2,
      roomNumber: '118',
      amenities: ['WiFi', 'AC', 'Kitchenette', 'Private Bathroom', 'Smart TV', 'Mini Bar'],
      status: 'available',
      images: [
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&h=300&fit=crop'
      ],
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      description: 'A modern and comfortable studio room with all essential amenities for a pleasant stay.',
      features: ['City View', 'Balcony', 'Air Conditioning', 'Free WiFi']
    },
    {
      id: 2,
      name: 'Premium Suite',
      type: 'room',
      price: 180,
      size: '45 sqm',
      maxGuests: 3,
      roomNumber: '205',
      amenities: ['WiFi', 'AC', 'Kitchenette', 'Private Bathroom', 'Smart TV', 'Mini Bar', 'Balcony'],
      status: 'available',
      images: [
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop'
      ],
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      description: 'Spacious suite with premium amenities and stunning city views.',
      features: ['City View', 'Balcony', 'Air Conditioning', 'Free WiFi', 'Room Service']
    }
  ]);

  const [newRoom, setNewRoom] = useState<NewRoom>({
    name: '',
    type: 'room',
    price: '',
    size: '',
    maxGuests: '',
    roomNumber: '',
    amenities: [] as string[],
    description: '',
    features: []
  });

  const availableAmenities = [
    'WiFi', 'AC', 'Kitchenette', 'Full Kitchen', 'Private Bathroom', 'Smart TV', 
    'Mini Bar', 'Balcony', 'Parking', 'City View', 'Private Terrace', 'Jacuzzi', 
    'Gym Access', 'Room Service', 'Daily Housekeeping', 'Laundry Service'
  ];

  const handleAddRoom = (e: React.FormEvent) => {
    e.preventDefault();
    const roomData = {
      id: rooms.length + 1,
      ...newRoom,
      price: parseInt(newRoom.price),
      maxGuests: parseInt(newRoom.maxGuests),
      status: 'available',
      images: selectedImages.length > 0 ? [] : ['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop'],
      videoUrl: selectedVideo ? URL.createObjectURL(selectedVideo) : 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4'
    };
    setRooms([...rooms, roomData]);
    setNewRoom({ name: '', type: 'room', price: '', size: '', maxGuests: '', roomNumber: '', amenities: [] as string[], description: '', features: [] });
    setSelectedImages([]);
    setSelectedVideo(null);
    setShowAddRoom(false);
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
    setNewRoom(prev => ({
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
          <h1 className="text-2xl font-bold text-gray-900">Room Management</h1>
          <p className="text-gray-600">Manage rooms, upload photos and videos, set pricing and amenities</p>
        </div>
        <Button onClick={() => setShowAddRoom(true)} className="flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Add New Room</span>
        </Button>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <Card key={room.id} className="shadow-lg overflow-hidden">
            <div className="relative h-48">
              <Image
                src={room.images[0]}
                alt={room.name}
                fill
                className="object-cover"
              />
              <div className="absolute top-4 right-4">
                <Badge className={getStatusColor(room.status)}>
                  {room.status}
                </Badge>
              </div>
              <div className="absolute top-4 left-4">
                <Badge variant="secondary" className="bg-white/90 text-gray-900">
                  Room {room.roomNumber}
                </Badge>
              </div>
            </div>
            
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{room.name}</CardTitle>
                  <CardDescription className="flex items-center mt-1">
                    <Square className="h-4 w-4 mr-1" />
                    {room.size} • {room.maxGuests} guests
                  </CardDescription>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">${room.price}</p>
                  <p className="text-sm text-gray-500">per night</p>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="pt-0">
              <p className="text-sm text-gray-600 mb-4">{room.description}</p>
              
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Amenities:</p>
                <div className="flex flex-wrap gap-1">
                  {room.amenities.slice(0, 4).map((amenity, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {amenity}
                    </Badge>
                  ))}
                  {room.amenities.length > 4 && (
                    <Badge variant="secondary" className="text-xs">
                      +{room.amenities.length - 4} more
                    </Badge>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <ImageIcon className="h-4 w-4 mr-1" />
                    <span>{room.images.length} photos</span>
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

      {/* Add Room Modal */}
      {showAddRoom && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Add New Room</CardTitle>
              <CardDescription>Create a new room with photos, videos, and amenities</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddRoom} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="roomName">Room Name</Label>
                    <Input
                      id="roomName"
                      value={newRoom.name}
                      onChange={(e) => setNewRoom({ ...newRoom, name: e.target.value })}
                      placeholder="e.g., Deluxe Studio"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="roomNumber">Room Number</Label>
                    <Input
                      id="roomNumber"
                      value={newRoom.roomNumber}
                      onChange={(e) => setNewRoom({ ...newRoom, roomNumber: e.target.value })}
                      placeholder="e.g., 118"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="roomPrice">Price per Night ($)</Label>
                    <Input
                      id="roomPrice"
                      type="number"
                      value={newRoom.price}
                      onChange={(e) => setNewRoom({ ...newRoom, price: e.target.value })}
                      placeholder="120"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="roomSize">Size (sqm)</Label>
                    <Input
                      id="roomSize"
                      value={newRoom.size}
                      onChange={(e) => setNewRoom({ ...newRoom, size: e.target.value })}
                      placeholder="35"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxGuests">Max Guests</Label>
                    <Input
                      id="maxGuests"
                      type="number"
                      value={newRoom.maxGuests}
                      onChange={(e) => setNewRoom({ ...newRoom, maxGuests: e.target.value })}
                      placeholder="2"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="roomDescription">Description</Label>
                  <Textarea
                    id="roomDescription"
                    value={newRoom.description}
                    onChange={(e) => setNewRoom({ ...newRoom, description: e.target.value })}
                    placeholder="Describe the room features and amenities..."
                    rows={3}
                  />
                </div>

                {/* Photo Upload */}
                <div className="space-y-2">
                  <Label>Room Photos</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-sm text-gray-600 mb-2">Upload room photos</p>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label htmlFor="image-upload">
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
                  <Label>Room Video Tour</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Video className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-sm text-gray-600 mb-2">Upload room video tour</p>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={handleVideoUpload}
                      className="hidden"
                      id="video-upload"
                    />
                    <label htmlFor="video-upload">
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
                  <Label>Amenities</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {availableAmenities.map((amenity) => (
                      <button
                        key={amenity}
                        type="button"
                        onClick={() => toggleAmenity(amenity)}
                        className={`flex items-center space-x-2 p-2 rounded-lg border text-sm transition-colors ${
                          newRoom.amenities.includes(amenity)
                            ? 'bg-blue-50 border-blue-200 text-blue-700'
                            : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {newRoom.amenities.includes(amenity) ? (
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
                  <Button type="submit" className="flex-1">Create Room</Button>
                  <Button type="button" variant="outline" onClick={() => setShowAddRoom(false)} className="flex-1">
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

export default RoomsManagement;
