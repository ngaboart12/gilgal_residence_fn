'use client';

import React from 'react';
import Link from 'next/link';
import { CalendarDays } from 'lucide-react';

interface BookNowButtonProps {
  className?: string;
  children?: React.ReactNode;
  roomId?: string;
  roomType?: 'room' | 'apartment';
}

const BookNowButton: React.FC<BookNowButtonProps> = ({ 
  className = "bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center",
  children = "Book Now",
  roomId = "1",
  roomType = "room"
}) => {
  const reservationUrl = `/reservation/${roomId}?type=${roomType}`;
  
  return (
    <Link href={reservationUrl} className={className}>
      <CalendarDays className="h-5 w-5 mr-2" />
      {children}
    </Link>
  );
};

export default BookNowButton;
