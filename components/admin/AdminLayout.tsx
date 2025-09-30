'use client';

import React, { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { 
  Users, 
  Calendar, 
  Home, 
  Settings, 
  Building,
  Bed,
  Bell,
  ClipboardList,
  Laptop,
  Wallet,
  BookOpen,
  BarChart3,
  Tag,
  Cog,
  ShoppingCart,
  Wrench,
  Search,
  Plus,
  User,
  ChevronDown,
  Activity
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();

  const navigationItems = [
    { id: 'home', label: 'Home', icon: Home, path: '/admin-dashboard-2024' },
    { 
      id: 'daily-operations', 
      label: 'Daily Operations', 
      icon: null,
      children: [
        { id: 'reservations', label: 'Reservations', icon: Calendar, path: '/admin-dashboard-2024/reservations' },
        { id: 'guests', label: 'Guests', icon: Users, path: '/admin-dashboard-2024/guests' },
        { id: 'housekeeping', label: 'Housekeeping', icon: Wrench, path: '/admin-dashboard-2024/housekeeping' },
        { id: 'tasks', label: 'Tasks', icon: ClipboardList, path: '/admin-dashboard-2024/tasks' }
      ]
    },
    { 
      id: 'documents', 
      label: 'Documents', 
      icon: null,
      children: [
        { id: 'online-booking', label: 'Online Booking', icon: Laptop, path: '/admin-dashboard-2024/online-booking' },
        { id: 'accounts', label: 'Accounts', icon: Wallet, path: '/admin-dashboard-2024/accounts' },
        { id: 'cash-books', label: 'Cash Books', icon: BookOpen, path: '/admin-dashboard-2024/cash-books' },
        { id: 'reports', label: 'Reports', icon: BarChart3, path: '/admin-dashboard-2024/reports' }
      ]
    }
  ];

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* Fixed Top Header */}
      <div className="bg-white shadow-sm border-b fixed top-0 left-0 right-0 z-50">
        <div className="w-full px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Building className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Gilgal Residence</span>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Q Search"
                  className="pl-10 bg-gray-50 border-gray-200"
                />
              </div>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </Button>
              <Button variant="ghost" size="sm">
                <Activity className="h-5 w-5" />
              </Button>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-blue-600" />
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-900">Admin</p>
                  <p className="text-gray-500">Gilgal Residence</p>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </div>
              <Button 
                className="bg-green-600 hover:bg-green-700 text-white"
                onClick={() => handleNavigation('/admin-dashboard-2024/reservations')}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Booking
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Sidebar - Full Height */}
      <div className="w-64 bg-white shadow-sm border-r fixed left-0 top-0 bottom-0 z-40 overflow-y-auto">
        <div className="p-6 pt-24">
          {/* User Profile */}
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Admin</p>
              <p className="text-sm text-gray-500">Gilgal Residence</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-2">
            {navigationItems.map((item) => (
              <div key={item.id}>
                {item.children ? (
                  <div>
                    <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      {item.label}
                    </div>
                    {item.children.map((child) => (
                      <button
                        key={child.id}
                        onClick={() => handleNavigation(child.path)}
                        className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                          pathname === child.path
                            ? 'bg-blue-100 text-blue-700'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        <child.icon className="h-4 w-4" />
                        <span className="text-sm">{child.label}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <button
                    onClick={() => handleNavigation(item.path)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      pathname === item.path
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span className="text-sm">{item.label}</span>
                  </button>
                )}
              </div>
            ))}
            
            {/* Settings at bottom */}
            <div className="pt-4 border-t border-gray-200">
              <button
                onClick={() => handleNavigation('/admin-dashboard-2024/settings')}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  pathname === '/admin-dashboard-2024/settings'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Settings className="h-4 w-4" />
                <span className="text-sm">Settings</span>
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Main Content with proper margins */}
      <div className="ml-64 pt-20 p-6 overflow-x-hidden">
        {children}
      </div>
    </div>
  );
};

export default AdminLayout;
