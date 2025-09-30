'use client';

import React from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import GuestsManagement from '@/components/admin/GuestsManagement';

const GuestsPage = () => {
  return (
    <AdminLayout>
      <GuestsManagement />
    </AdminLayout>
  );
};

export default GuestsPage;
