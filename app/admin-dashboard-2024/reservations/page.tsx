'use client';

import React from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import ReservationsManagement from '@/components/admin/ReservationsManagement';

const ReservationsPage = () => {
  return (
    <AdminLayout>
      <ReservationsManagement />
    </AdminLayout>
  );
};

export default ReservationsPage;
