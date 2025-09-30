'use client';

import React from 'react';
import { Calendar, DollarSign, Users, Bed, TrendingUp, Activity } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const DashboardOverview = () => {
  // Mock data - replace with actual API calls
  const stats = {
    totalReservations: 24,
    confirmedReservations: 18,
    checkedInReservations: 6,
    totalRevenue: 15420,
    totalStaff: 8,
    activeStaff: 7,
    totalRooms: 12,
    availableRooms: 8
  };

  const recentReservations = [
    {
      id: 1,
      guestName: 'David Smith',
      roomNumber: '118',
      checkIn: '2024-12-25',
      checkOut: '2024-12-28',
      status: 'confirmed',
      total: 360
    },
    {
      id: 2,
      guestName: 'Alice Brown',
      roomNumber: '201',
      checkIn: '2024-12-30',
      checkOut: '2025-01-05',
      status: 'checked-in',
      total: 2250
    },
    {
      id: 3,
      guestName: 'Bob Davis',
      roomNumber: '119',
      checkIn: '2024-12-15',
      checkOut: '2024-12-18',
      status: 'due-in',
      total: 360
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'checked-in': return 'bg-green-100 text-green-800';
      case 'due-in': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening at Gilgal Residence.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Reservations</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalReservations}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-3xl font-bold text-gray-900">${stats.totalRevenue.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Staff</p>
                <p className="text-3xl font-bold text-gray-900">{stats.activeStaff}</p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Available Rooms</p>
                <p className="text-3xl font-bold text-gray-900">{stats.availableRooms}</p>
              </div>
              <Bed className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Reservations */}
      <Card className="shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Reservations</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentReservations.map((reservation) => (
              <div key={reservation.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{reservation.guestName}</p>
                    <p className="text-sm text-gray-500">Room {reservation.roomNumber} • {reservation.checkIn} to {reservation.checkOut}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(reservation.status)}`}>
                    {reservation.status.replace('-', ' ')}
                  </span>
                  <span className="font-semibold text-gray-900">${reservation.total}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardOverview;
