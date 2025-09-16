import React, { useState, useRef } from 'react';
import { liveTVChannels } from '../data/content';
import ImageWithFallback from './ImageWithFallback';

const LiveTVSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const scrollContainerRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -300,
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 300,
        behavior: 'smooth'
      });
    }
  };

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  return (
    <div className="mt-8 px-2 md:px-4">
      <div className="flex items-center justify-between mb-4 md:mb-6 ml-2 md:ml-4">
        <h2 className="text-xl md:text-2xl font-bold text-zee5-light-gray">
          Live TV Channels
        </h2>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
          <span className="text-sm text-zee5-text">Live Now</span>
        </div>
      </div>
      
      <div className="relative group">
        {/* Left Arrow */}
        {showLeftArrow && (
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-black bg-opacity-50 hover:bg-opacity-70 text-white rounded-full p-4 transition-all duration-300 opacity-0 group-hover:opacity-100"
          >
            <i className="fas fa-chevron-left text-xl"></i>
          </button>
        )}

        {/* Right Arrow */}
        {showRightArrow && (
          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-black bg-opacity-50 hover:bg-opacity-70 text-white rounded-full p-4 transition-all duration-300 opacity-0 group-hover:opacity-100"
          >
            <i className="fas fa-chevron-right text-xl"></i>
          </button>
        )}

        {/* Content Container */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex space-x-2 md:space-x-4 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {liveTVChannels.map((channel, index) => (
            <div
              key={channel.id}
              className="trending-card flex-shrink-0 w-48 md:w-60 relative group/item hover-lift"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="relative overflow-hidden rounded-lg transition-all duration-300 group-hover/item:scale-105 group-hover/item:border-4 group-hover/item:border-white">
                <ImageWithFallback
                  src={channel.image}
                  alt={channel.name}
                  className="trending-image w-full h-80 object-cover"
                  fallbackText={channel.name}
                />
                
                {/* Live Badge */}
                <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-bold animate-pulse">
                  LIVE
                </div>
                
                {/* Channel Name Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                  <h4 className="text-white font-semibold text-lg mb-1">{channel.name}</h4>
                  <p className="text-zee5-text text-sm">{channel.category}</p>
                </div>
                
                {/* Hover Overlay */}
                {hoveredIndex === index && (
                  <div className="absolute inset-0 bg-white bg-opacity-95 flex flex-col justify-end p-4 transition-all duration-300">
                    <h4 className="text-black font-semibold text-lg mb-2">{channel.name}</h4>
                    <p className="text-gray-600 text-sm mb-3">{channel.category}</p>
                    
                    <div className="flex space-x-2">
                      <button className="bg-red-600 text-white px-4 py-2 rounded text-sm font-semibold hover:bg-red-700 transition-all duration-300 flex items-center">
                        <i className="fas fa-play mr-2"></i>
                        Watch Live
                      </button>
                      <button className="bg-gray-200 text-gray-800 px-4 py-2 rounded text-sm font-semibold hover:bg-gray-300 transition-all duration-300 flex items-center">
                        <i className="fas fa-share mr-2"></i>
                        Share
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveTVSection;
