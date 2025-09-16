import React, { useState, useRef } from 'react';
import ContentDetailModal from './ContentDetailModal';
import ImageWithFallback from './ImageWithFallback';

const ContentSection = ({ title, content, showRating = false, showYear = false, showSeasons = false, showAgeGroup = false, isLive = false }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const scrollContainerRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [selectedContent, setSelectedContent] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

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

  const handleContentClick = (item) => {
    setSelectedContent(item);
    setShowDetailModal(true);
  };

  return (
    <div className="mt-8 px-2 md:px-4">
      <h2 className="text-xl md:text-2xl font-bold text-zee5-light-gray mb-4 md:mb-6 ml-2 md:ml-4">
        {title}
      </h2>
      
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
          {content.map((item, index) => (
            <div
              key={item.id}
              className="trending-card flex-shrink-0 w-48 md:w-60 relative group/item hover-lift cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => handleContentClick(item)}
            >
              <div className="relative overflow-hidden rounded-lg transition-all duration-300 group-hover/item:scale-105 group-hover/item:border-4 group-hover/item:border-white">
                <ImageWithFallback
                  src={item.image}
                  alt={item.title || item.name}
                  className="trending-image w-full h-80 object-cover"
                  fallbackText={item.title || item.name}
                />
                
                {/* Live Badge for Live TV */}
                {isLive && (
                  <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-bold">
                    LIVE
                  </div>
                )}
                
                {/* Rating Badge */}
                {showRating && item.rating && (
                  <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs font-bold">
                    ⭐ {item.rating}
                  </div>
                )}
                
                {/* Hover Overlay */}
                {hoveredIndex === index && (
                  <div className="absolute inset-0 bg-white bg-opacity-95 flex flex-col justify-end p-4 transition-all duration-300">
                    <h4 className="text-black font-semibold text-lg mb-2">{item.title || item.name}</h4>
                    
                    {/* Additional Info */}
                    <div className="text-sm text-gray-600 mb-3">
                      {showYear && item.year && <span>{item.year}</span>}
                      {showSeasons && item.seasons && <span> • {item.seasons} Season{item.seasons > 1 ? 's' : ''}</span>}
                      {showAgeGroup && item.ageGroup && <span> • Age {item.ageGroup}</span>}
                      {item.category && <span> • {item.category}</span>}
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="bg-zee5-purple text-white px-4 py-2 rounded text-sm font-semibold hover:bg-purple-600 transition-all duration-300 flex items-center">
                        <i className="fas fa-play mr-2"></i>
                        {isLive ? 'Watch Live' : 'Watch'}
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

      {/* Content Detail Modal */}
      <ContentDetailModal
        isOpen={showDetailModal}
        onClose={() => setShowDetailModal(false)}
        content={selectedContent}
      />
    </div>
  );
};

export default ContentSection;
