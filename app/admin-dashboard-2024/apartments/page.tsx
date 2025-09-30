'use client';

import React from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import ApartmentsManagement from '@/components/admin/ApartmentsManagement';

const ApartmentsPage = () => {
  return (
    <AdminLayout>
      <ApartmentsManagement />
    </AdminLayout>
  );
};

export default ApartmentsPage;
