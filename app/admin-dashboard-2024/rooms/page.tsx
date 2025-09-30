'use client';

import React from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import RoomsManagement from '@/components/admin/RoomsManagement';

const RoomsPage = () => {
  return (
    <AdminLayout>
      <RoomsManagement />
    </AdminLayout>
  );
};

export default RoomsPage;
