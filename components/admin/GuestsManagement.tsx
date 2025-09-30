'use client';

import React, { useState } from 'react';
import { 
  Search, 
  Filter,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  MapPin,
  Bed,
  CheckCircle,
  XCircle,
  Eye,
  MessageSquare,
  Star,
  Users,
  Building,
  Car,
  UtensilsCrossed,
  Wifi,
  ChevronDown,
  MoreHorizontal,
  Download,
  Printer
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

const GuestsManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDate, setFilterDate] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // grid or list

  // Mock data - approved reservations (guests)
  const [guests, setGuests] = useState([
    {
      id: 1,
      bookingId: '2319',
      guestName: 'David Smith',
      email: 'david.smith@email.com',
      phone: '+1 (555) 111-2222',
      nationality: 'American',
      idNumber: 'US123456789',
      roomType: 'Deluxe Studio',
      roomNumber: '118',
      checkIn: '2024-12-25',
      checkOut: '2024-12-28',
      guests: 2,
      adults: 2,
      children: 0,
      total: 360,
      status: 'checked-in',
      source: 'Booking.com',
      bookingDate: '2024-12-20',
      specialRequests: 'Late check-in requested, ground floor preferred',
      preferences: ['Non-smoking', 'City view', 'Early check-in'],
      loyaltyTier: 'Gold',
      totalStays: 5,
      lastVisit: '2024-10-15',
      arrivalTime: '15:30',
      departureTime: '11:00',
      paymentMethod: 'Credit Card',
      emergencyContact: '+1 (555) 999-8888',
      dietaryRestrictions: 'Vegetarian',
      anniversary: '2024-12-26',
      purposeOfVisit: 'Business',
      company: 'Tech Solutions Inc.',
      notes: 'VIP guest, prefers room service, anniversary celebration'
    },
    {
      id: 2,
      bookingId: '2320',
      guestName: 'Alice Brown',
      email: 'alice.brown@email.com',
      phone: '+1 (555) 333-4444',
      nationality: 'Canadian',
      idNumber: 'CA987654321',
      roomType: 'Luxury Penthouse',
      roomNumber: '201',
      checkIn: '2024-12-30',
      checkOut: '2025-01-05',
      guests: 4,
      adults: 2,
      children: 2,
      total: 2250,
      status: 'confirmed',
      source: 'Expedia',
      bookingDate: '2024-12-22',
      specialRequests: 'Anniversary celebration, connecting rooms preferred',
      preferences: ['Ocean view', 'Late checkout', 'Room service'],
      loyaltyTier: 'Platinum',
      totalStays: 12,
      lastVisit: '2024-11-20',
      arrivalTime: '14:00',
      departureTime: '12:00',
      paymentMethod: 'PayPal',
      emergencyContact: '+1 (555) 777-6666',
      dietaryRestrictions: 'None',
      anniversary: '2024-12-31',
      purposeOfVisit: 'Leisure',
      company: '',
      notes: 'Returning guest, high value customer, family with children'
    },
    {
      id: 3,
      bookingId: '2321',
      guestName: 'Bob Davis',
      email: 'bob.davis@email.com',
      phone: '+1 (555) 555-6666',
      nationality: 'British',
      idNumber: 'GB456789123',
      roomType: 'Deluxe Studio',
      roomNumber: '119',
      checkIn: '2024-12-15',
      checkOut: '2024-12-18',
      guests: 1,
      adults: 1,
      children: 0,
      total: 360,
      status: 'due-in',
      source: 'Airbnb',
      bookingDate: '2024-12-10',
      specialRequests: 'Ground floor preferred, quiet room',
      preferences: ['Quiet area', 'Business center access'],
      loyaltyTier: 'Silver',
      totalStays: 2,
      lastVisit: '2024-09-10',
      arrivalTime: '16:00',
      departureTime: '10:00',
      paymentMethod: 'Credit Card',
      emergencyContact: '+1 (555) 333-2222',
      dietaryRestrictions: 'Gluten-free',
      anniversary: '',
      purposeOfVisit: 'Business',
      company: 'Global Consulting Ltd.',
      notes: 'Business traveler, needs reliable WiFi, early meetings'
    },
    {
      id: 4,
      bookingId: '2322',
      guestName: 'Carol White',
      email: 'carol.white@email.com',
      phone: '+1 (555) 777-8888',
      nationality: 'Australian',
      idNumber: 'AU789123456',
      roomType: 'Luxury Penthouse',
      roomNumber: '202',
      checkIn: '2024-12-10',
      checkOut: '2024-12-12',
      guests: 2,
      adults: 2,
      children: 0,
      total: 900,
      status: 'checked-out',
      source: 'Direct',
      bookingDate: '2024-12-05',
      specialRequests: 'Early check-in requested, honeymoon suite',
      preferences: ['Romantic setup', 'Champagne service', 'Spa access'],
      loyaltyTier: 'Diamond',
      totalStays: 8,
      lastVisit: '2024-12-12',
      arrivalTime: '13:00',
      departureTime: '11:30',
      paymentMethod: 'Credit Card',
      emergencyContact: '+1 (555) 111-0000',
      dietaryRestrictions: 'None',
      anniversary: '2024-12-11',
      purposeOfVisit: 'Honeymoon',
      company: '',
      notes: 'Honeymoon couple, very satisfied with previous stays'
    }
  ]);

  const filteredGuests = guests.filter(guest => {
    const matchesSearch = guest.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         guest.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         guest.roomNumber.includes(searchTerm) ||
                         guest.bookingId.includes(searchTerm);
    
    const today = new Date().toISOString().split('T')[0];
    const matchesDate = filterDate === 'all' || 
                       (filterDate === 'today' && guest.checkIn === today) ||
                       (filterDate === 'tomorrow' && guest.checkIn === new Date(Date.now() + 86400000).toISOString().split('T')[0]) ||
                       (filterDate === 'this-week' && new Date(guest.checkIn) >= new Date() && new Date(guest.checkIn) <= new Date(Date.now() + 7 * 86400000));
    
    const matchesStatus = filterStatus === 'all' || guest.status === filterStatus;
    
    return matchesSearch && matchesDate && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'checked-in': return 'bg-green-100 text-green-800 border-green-200';
      case 'due-in': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'checked-out': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="h-3 w-3" />;
      case 'checked-in': return <CheckCircle className="h-3 w-3" />;
      case 'due-in': return <Clock className="h-3 w-3" />;
      case 'checked-out': return <XCircle className="h-3 w-3" />;
      default: return <Clock className="h-3 w-3" />;
    }
  };

  const getLoyaltyTierColor = (tier: string) => {
    switch (tier) {
      case 'Diamond': return 'bg-purple-100 text-purple-800';
      case 'Platinum': return 'bg-gray-100 text-gray-800';
      case 'Gold': return 'bg-yellow-100 text-yellow-800';
      case 'Silver': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const todayGuests = guests.filter(guest => guest.checkIn === new Date().toISOString().split('T')[0]);
  const tomorrowGuests = guests.filter(guest => guest.checkIn === new Date(Date.now() + 86400000).toISOString().split('T')[0]);
  const checkedInGuests = guests.filter(guest => guest.status === 'checked-in');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Guest Management</h1>
          <p className="text-gray-600">Manage all approved reservations and guest information</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" className="flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </Button>
          <Button variant="outline" className="flex items-center space-x-2">
            <Printer className="h-4 w-4" />
            <span>Print</span>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Today's Arrivals</p>
                <p className="text-3xl font-bold text-blue-600">{todayGuests.length}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Tomorrow's Arrivals</p>
                <p className="text-3xl font-bold text-green-600">{tomorrowGuests.length}</p>
              </div>
              <Clock className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Currently Checked-in</p>
                <p className="text-3xl font-bold text-purple-600">{checkedInGuests.length}</p>
              </div>
              <User className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Guests</p>
                <p className="text-3xl font-bold text-orange-600">{guests.length}</p>
              </div>
              <Users className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="shadow-sm border">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by guest name, email, room number, or booking ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Select value={filterDate} onValueChange={setFilterDate}>
                <SelectTrigger className="w-40">
                  <Calendar className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by date" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Dates</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="tomorrow">Tomorrow</SelectItem>
                  <SelectItem value="this-week">This Week</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-40">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="checked-in">Checked-in</SelectItem>
                  <SelectItem value="due-in">Due In</SelectItem>
                  <SelectItem value="checked-out">Checked-out</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                More Filters <ChevronDown className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Guests Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredGuests.map((guest) => (
          <Card key={guest.id} className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{guest.guestName}</CardTitle>
                    <CardDescription className="flex items-center mt-1">
                      <Building className="h-4 w-4 mr-1" />
                      Room {guest.roomNumber} • {guest.roomType}
                    </CardDescription>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <Badge className={`${getStatusColor(guest.status)} border`}>
                    {getStatusIcon(guest.status)}
                    <span className="ml-1 capitalize">{guest.status.replace('-', ' ')}</span>
                  </Badge>
                  <Badge className={getLoyaltyTierColor(guest.loyaltyTier)}>
                    {guest.loyaltyTier}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Contact Information */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-600">{guest.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-600">{guest.phone}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-600">{guest.nationality}</span>
                </div>
              </div>

              {/* Stay Details */}
              <div className="grid grid-cols-2 gap-4 p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-xs text-gray-500">Check-in</p>
                  <p className="text-sm font-semibold">{guest.checkIn}</p>
                  <p className="text-xs text-gray-500">{guest.arrivalTime}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Check-out</p>
                  <p className="text-sm font-semibold">{guest.checkOut}</p>
                  <p className="text-xs text-gray-500">{guest.departureTime}</p>
                </div>
              </div>

              {/* Guest Details */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Guests:</span>
                  <span className="font-medium">{guest.adults} adults, {guest.children} children</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Total Stays:</span>
                  <span className="font-medium">{guest.totalStays}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Purpose:</span>
                  <span className="font-medium">{guest.purposeOfVisit}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Payment:</span>
                  <span className="font-medium">{guest.paymentMethod}</span>
                </div>
              </div>

              {/* Special Requests */}
              {guest.specialRequests && (
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-xs font-medium text-blue-800 mb-1">Special Requests</p>
                  <p className="text-sm text-blue-700">{guest.specialRequests}</p>
                </div>
              )}

              {/* Preferences */}
              {guest.preferences && guest.preferences.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-gray-700 mb-2">Preferences</p>
                  <div className="flex flex-wrap gap-1">
                    {guest.preferences.slice(0, 3).map((pref, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {pref}
                      </Badge>
                    ))}
                    {guest.preferences.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{guest.preferences.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex space-x-2 pt-2">
                <Button size="sm" variant="outline" className="flex-1">
                  <Eye className="h-4 w-4 mr-1" />
                  View Details
                </Button>
                <Button size="sm" variant="outline" className="flex-1">
                  <MessageSquare className="h-4 w-4 mr-1" />
                  Contact
                </Button>
                <Button size="sm" variant="outline">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {filteredGuests.length === 0 && (
        <Card className="shadow-sm">
          <CardContent className="p-12 text-center">
            <User className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No guests found</h3>
            <p className="text-gray-500">Try adjusting your search criteria or filters.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default GuestsManagement;
