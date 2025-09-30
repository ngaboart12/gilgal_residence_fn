'use client';

import React, { useState } from 'react';
import { 
  Search, 
  ChevronDown,
  CheckSquare,
  Square,
  CheckCircle,
  XCircle,
  Clock,
  UserCheck,
  MoreHorizontal
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

const ReservationsManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedReservations, setSelectedReservations] = useState<number[]>([]);

  // Mock data
  const [reservations, setReservations] = useState([
    {
      id: 1,
      bookingId: '2319',
      guestName: 'David Smith',
      email: 'david@email.com',
      phone: '+1 (555) 111-2222',
      roomType: 'Deluxe Studio',
      roomNumber: '118',
      checkIn: '01.10.23',
      checkOut: '02.10.23',
      guests: 2,
      total: 70,
      balance: 70,
      status: 'confirmed',
      source: 'Booking.com',
      bookingDate: '2024-12-20',
      orders: 0,
      selfCheckIn: false,
      selfCheckOut: false,
      specialRequests: 'Late check-in requested'
    },
    {
      id: 2,
      bookingId: '2320',
      guestName: 'Alice Brown',
      email: 'alice@email.com',
      phone: '+1 (555) 333-4444',
      roomType: 'Luxury Penthouse',
      roomNumber: '201',
      checkIn: '01.10.23',
      checkOut: '02.10.23',
      guests: 4,
      total: 200,
      balance: 0,
      status: 'checked-in',
      source: 'Expedia',
      bookingDate: '2024-12-22',
      orders: 1,
      selfCheckIn: true,
      selfCheckOut: false,
      specialRequests: 'Anniversary celebration'
    },
    {
      id: 3,
      bookingId: '2321',
      guestName: 'Bob Davis',
      email: 'bob@email.com',
      phone: '+1 (555) 555-6666',
      roomType: 'Deluxe Studio',
      roomNumber: '119',
      checkIn: '01.10.23',
      checkOut: '02.10.23',
      guests: 1,
      total: 70,
      balance: -200,
      status: 'due-in',
      source: 'Airbnb',
      bookingDate: '2024-12-10',
      orders: 0,
      selfCheckIn: false,
      selfCheckOut: false,
      specialRequests: 'Ground floor preferred'
    },
    {
      id: 4,
      bookingId: '2322',
      guestName: 'Carol White',
      email: 'carol@email.com',
      phone: '+1 (555) 777-8888',
      roomType: 'Luxury Penthouse',
      roomNumber: '202',
      checkIn: '01.10.23',
      checkOut: '02.10.23',
      guests: 2,
      total: 200,
      balance: 0,
      status: 'checked-out',
      source: 'Direct',
      bookingDate: '2024-12-05',
      orders: 2,
      selfCheckIn: true,
      selfCheckOut: true,
      specialRequests: 'Early check-in requested'
    }
  ]);

  const toggleReservationSelection = (id: number) => {
    setSelectedReservations(prev => 
      prev.includes(id) 
        ? prev.filter(resId => resId !== id)
        : [...prev, id]
    );
  };

  const selectAllReservations = () => {
    if (selectedReservations.length === filteredReservations.length) {
      setSelectedReservations([]);
    } else {
      setSelectedReservations(filteredReservations.map(r => r.id));
    }
  };

  const filteredReservations = reservations.filter(reservation => {
    const matchesSearch = reservation.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reservation.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reservation.roomType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reservation.bookingId.includes(searchTerm);
    const matchesFilter = filterStatus === 'all' || reservation.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'checked-in': return 'bg-green-100 text-green-800 border-green-200';
      case 'due-in': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'checked-out': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="h-3 w-3" />;
      case 'checked-in': return <UserCheck className="h-3 w-3" />;
      case 'due-in': return <Clock className="h-3 w-3" />;
      case 'checked-out': return <CheckSquare className="h-3 w-3" />;
      case 'cancelled': return <XCircle className="h-3 w-3" />;
      default: return <Clock className="h-3 w-3" />;
    }
  };

  const getSourceIcon = (source: string) => {
    switch (source.toLowerCase()) {
      case 'booking.com': return '🏨';
      case 'expedia': return '✈️';
      case 'airbnb': return '🏠';
      case 'direct': return '📞';
      default: return '🌐';
    }
  };

  const updateReservationStatus = (id: number, status: string) => {
    setReservations(reservations.map(r => 
      r.id === id ? { ...r, status } : r
    ));
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Reservations</h1>
        <p className="text-gray-600">Manage all hotel reservations and bookings</p>
      </div>

      {/* Search and Filters */}
      <Card className="shadow-sm border">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Q Search by guest, reservation....."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Select>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Check In" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="tomorrow">Tomorrow</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Check Out" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="tomorrow">Tomorrow</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Booking" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Guest" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Guests</SelectItem>
                  <SelectItem value="vip">VIP</SelectItem>
                  <SelectItem value="regular">Regular</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="checked-in">Checked In</SelectItem>
                  <SelectItem value="due-in">Due In</SelectItem>
                  <SelectItem value="checked-out">Checked Out</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                More <ChevronDown className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reservations Table */}
      <Card className="shadow-sm border overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left">
                    <button
                      onClick={selectAllReservations}
                      className="flex items-center space-x-2"
                    >
                      {selectedReservations.length === filteredReservations.length ? (
                        <CheckSquare className="h-4 w-4 text-blue-600" />
                      ) : (
                        <Square className="h-4 w-4 text-gray-400" />
                      )}
                      <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Booking</span>
                    </button>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guests</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check-In</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check-Out</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Orders</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Balance</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Source</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Self Check In / Out</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredReservations.map((reservation) => (
                  <tr key={reservation.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => toggleReservationSelection(reservation.id)}
                          className="flex items-center space-x-2"
                        >
                          {selectedReservations.includes(reservation.id) ? (
                            <CheckSquare className="h-4 w-4 text-blue-600" />
                          ) : (
                            <Square className="h-4 w-4 text-gray-400" />
                          )}
                          <span className="text-sm font-medium text-gray-900">{reservation.bookingId}</span>
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{reservation.roomNumber}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{reservation.guestName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{reservation.checkIn}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{reservation.checkOut}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{reservation.orders}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">${reservation.total}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`text-sm font-medium ${
                        reservation.balance > 0 ? 'text-red-600' : 
                        reservation.balance < 0 ? 'text-green-600' : 'text-gray-900'
                      }`}>
                        ${Math.abs(reservation.balance)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{getSourceIcon(reservation.source)}</span>
                        <span className="text-sm text-gray-900">{reservation.source}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge className={`${getStatusColor(reservation.status)} border`}>
                        {getStatusIcon(reservation.status)}
                        <span className="ml-1 capitalize">{reservation.status.replace('-', ' ')}</span>
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        {reservation.selfCheckIn ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-500" />
                        )}
                        {reservation.selfCheckOut ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-500" />
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateReservationStatus(reservation.id, 'confirmed')}
                          disabled={reservation.status === 'confirmed'}
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          <div className="bg-white px-6 py-3 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Showing: 1 - {filteredReservations.length} of {filteredReservations.length}
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" disabled>Previous</Button>
                <Button variant="outline" size="sm" className="bg-blue-600 text-white">1</Button>
                <Button variant="outline" size="sm">2</Button>
                <Button variant="outline" size="sm">3</Button>
                <span className="text-gray-500">...</span>
                <Button variant="outline" size="sm">6</Button>
                <Button variant="outline" size="sm">Next</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReservationsManagement;
