'use client';

import React, { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import SearchSection from '@/components/SearchSection';
import VideoGallery from '@/components/VideoGallery';
import RoomsSection from '@/components/RoomsSection';
import ApartmentsSection from '@/components/ApartmentsSection';
import AmenitiesSection from '@/components/AmenitiesSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const HomePage = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const heroHeight = window.innerHeight;
      setIsScrolled(scrollPosition > heroHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navigation isScrolled={isScrolled} />
      <HeroSection />
      {/* <SearchSection /> */}
      <VideoGallery />
      <RoomsSection />
      <ApartmentsSection />
      <AmenitiesSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default HomePage;
