'use client';

import React, { useState } from 'react';
import { Video, Play, Camera, Clock, Eye, Volume2 } from 'lucide-react';

const VideoGallery: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  // Video gallery data - replace with your actual video URLs
  const videos = [
    {
      id: 1,
      title: "Genesis & Gilgal Residence Main Tour",
      thumbnail: "/images/genesis1/USP_9642.jpg",
      videoUrl: "/videos/ggr-main.mp4",
      duration: "3:30",
      category: "Property Tour"
    },
    {
      id: 2,
      title: "Genesis Residence Highlights",
      thumbnail: "/images/genesis1/USP_9681.jpg",
      videoUrl: "/videos/ggr-clip.mp4",
      duration: "2:45",
      category: "Highlights"
    },
    {
      id: 3,
      title: "Genesis Residence 2 Experience",
      thumbnail: "/images/genesis1/USP_9612.jpg",
      videoUrl: "/videos/ggr-2.mp4",
      duration: "4:15",
      category: "Genesis 2"
    },
    {
      id: 4,
      title: "Complete Virtual Tour",
      thumbnail: "/images/genesis1/USP_9636.jpg",
      videoUrl: "/videos/ggr-main.mp4",
      duration: "3:30",
      category: "Complete Tour"
    },
    {
      id: 5,
      title: "Amenities & Features",
      thumbnail: "/images/genesis1/USP_9617.jpg",
      videoUrl: "/videos/ggr-clip.mp4",
      duration: "2:45",
      category: "Amenities"
    },
    {
      id: 6,
      title: "Luxury Living Experience",
      thumbnail: "/images/genesis1/USP_9631.jpg",
      videoUrl: "/videos/ggr-2.mp4",
      duration: "4:15",
      category: "Luxury Experience"
    }
  ];

  const videoCategories = ["All", "Property Tour", "Highlights", "Genesis 2", "Complete Tour", "Amenities", "Luxury Experience"];
  const [activeVideoCategory, setActiveVideoCategory] = useState("All");

  const filteredVideos = activeVideoCategory === "All" 
    ? videos 
    : videos.filter(video => video.category === activeVideoCategory);

  return (
    <>
      <section id="videos" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <div className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-blue-100 text-blue-800 rounded-full text-xs sm:text-sm font-semibold mb-4 sm:mb-6">
              <Video className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
              Virtual Experience
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 px-4">Video Gallery</h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Take a virtual tour and experience the luxury of Gilgal Residence from the comfort of your home
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12 px-4">
            {videoCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveVideoCategory(category)}
                className={`px-3 py-2 sm:px-4 md:px-6 sm:py-2.5 md:py-3 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  activeVideoCategory === category
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredVideos.map((video) => (
              <div key={video.id} className="group bg-white rounded-2xl sm:rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-100">
                <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Play Button */}
                  <button 
                    onClick={() => setSelectedVideo(video.videoUrl)}
                    className="absolute inset-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                  >
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 sm:p-4 shadow-lg hover:bg-white transition-colors">
                      <Play className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600 ml-1" fill="currentColor" />
                    </div>
                  </button>

                  {/* Duration Badge */}
                  <div className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-black/70 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium">
                    {video.duration}
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-blue-600/90 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs font-semibold">
                    {video.category}
                  </div>
                </div>

                <div className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 line-clamp-2">{video.title}</h3>
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="text-xs sm:text-sm text-gray-500">Duration: {video.duration}</span>
                    <button 
                      onClick={() => setSelectedVideo(video.videoUrl)}
                      className="flex items-center text-blue-600 hover:text-blue-700 font-semibold text-xs sm:text-sm transition-colors"
                    >
                      <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                      Watch Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Featured Video Section */}
          <div className="mt-12 sm:mt-16 lg:mt-20 bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="relative h-64 sm:h-80 lg:h-full min-h-[300px] lg:min-h-[400px]">
                <img 
                  src="/images/genesis1/USP_9636.jpg" 
                  alt="Complete Virtual Tour"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-purple-600/80"></div>
                <button 
                  onClick={() => setSelectedVideo("/videos/ggr-main.mp4")}
                  className="absolute inset-0 flex items-center justify-center hover:scale-105 transition-transform duration-200"
                >
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 sm:p-4 shadow-2xl">
                    <Play className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600 ml-1" fill="currentColor" />
                  </div>
                </button>
              </div>
              <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                <div className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-blue-100 text-blue-800 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4 w-fit">
                  <Camera className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                  Featured Experience
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">Complete Virtual Tour</h3>
                <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">
                  Experience every corner of Genesis & Gilgal Residence with our comprehensive virtual tour. From luxurious rooms to world-class amenities, see what makes us special.
                </p>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
                  <div className="flex items-center">
                    <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                    3:30 minutes
                  </div>
                  <div className="flex items-center">
                    <Eye className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                    4.2K views
                  </div>
                  <div className="flex items-center">
                    <Volume2 className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                    Audio included
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedVideo("/videos/ggr-main.mp4")}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl font-semibold text-sm sm:text-base hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center w-full sm:w-fit justify-center"
                >
                  <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                  Watch Full Tour
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-3 sm:p-4">
          <div className="relative w-full max-w-6xl bg-black rounded-xl sm:rounded-2xl overflow-hidden">
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
            >
              <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <video
              src={selectedVideo}
              controls
              autoPlay
              className="w-full aspect-video"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default VideoGallery;
