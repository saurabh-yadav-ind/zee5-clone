import React from 'react';
import ImageWithFallback from './ImageWithFallback';

const ContentDetailModal = ({ isOpen, onClose, content }) => {
  if (!isOpen || !content) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
      <div className="bg-zee5-dark w-full max-w-4xl rounded-lg shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="relative">
          <ImageWithFallback
            src={content.image}
            alt={content.title}
            className="w-full h-64 md:h-80 object-cover"
            fallbackText={content.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black bg-opacity-50 hover:bg-opacity-70 text-white rounded-full p-2 transition-all duration-300"
          >
            <i className="fas fa-times text-xl"></i>
          </button>

          {/* Content Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              {content.title}
            </h1>
            <div className="flex items-center space-x-4 text-sm text-zee5-light-gray mb-4">
              <span>{content.type}</span>
              {content.year && <span>• {content.year}</span>}
              {content.rating && (
                <span className="flex items-center">
                  <i className="fas fa-star text-yellow-400 mr-1"></i>
                  {content.rating}
                </span>
              )}
              {content.seasons && <span>• {content.seasons} Season{content.seasons > 1 ? 's' : ''}</span>}
            </div>
          </div>
        </div>

        {/* Content Details */}
        <div className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Main Content */}
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-white mb-4">About</h2>
              <p className="text-zee5-text leading-relaxed mb-6">
                {content.description || `Experience the amazing ${content.type.toLowerCase()} "${content.title}". 
                ${content.type === 'Movie' ? 'A cinematic masterpiece' : 'An engaging series'} that will keep you entertained.`}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 mb-6">
                <button className="bg-zee5-purple text-white px-6 py-3 rounded-md font-semibold hover:bg-purple-600 transition-all duration-300 flex items-center">
                  <i className="fas fa-play mr-2"></i>
                  {content.isLive ? 'Watch Live' : 'Watch Now'}
                </button>
                <button className="bg-transparent text-white border border-white px-6 py-3 rounded-md font-semibold hover:bg-white hover:text-black transition-all duration-300 flex items-center">
                  <i className="fas fa-plus mr-2"></i>
                  Add to Watchlist
                </button>
                <button className="bg-transparent text-white border border-white px-6 py-3 rounded-md font-semibold hover:bg-white hover:text-black transition-all duration-300 flex items-center">
                  <i className="fas fa-share mr-2"></i>
                  Share
                </button>
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-zee5-light-gray">Type:</span>
                  <span className="text-white ml-2">{content.type}</span>
                </div>
                {content.year && (
                  <div>
                    <span className="text-zee5-light-gray">Year:</span>
                    <span className="text-white ml-2">{content.year}</span>
                  </div>
                )}
                {content.rating && (
                  <div>
                    <span className="text-zee5-light-gray">Rating:</span>
                    <span className="text-white ml-2">{content.rating}/10</span>
                  </div>
                )}
                {content.seasons && (
                  <div>
                    <span className="text-zee5-light-gray">Seasons:</span>
                    <span className="text-white ml-2">{content.seasons}</span>
                  </div>
                )}
                {content.ageGroup && (
                  <div>
                    <span className="text-zee5-light-gray">Age Group:</span>
                    <span className="text-white ml-2">{content.ageGroup}</span>
                  </div>
                )}
                {content.category && (
                  <div>
                    <span className="text-zee5-light-gray">Category:</span>
                    <span className="text-white ml-2">{content.category}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="w-full md:w-64">
              <h3 className="text-lg font-semibold text-white mb-4">More Like This</h3>
              <div className="space-y-3">
                {/* You can add similar content recommendations here */}
                <div className="flex items-center space-x-3 p-2 rounded hover:bg-zee5-gray hover:bg-opacity-30 transition-colors cursor-pointer">
                  <ImageWithFallback
                    src={content.image}
                    alt="Similar content"
                    className="w-12 h-16 object-cover rounded"
                    fallbackText="Similar"
                  />
                  <div>
                    <h4 className="text-white text-sm font-medium">Similar Title</h4>
                    <p className="text-zee5-text text-xs">Similar Genre</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-2 rounded hover:bg-zee5-gray hover:bg-opacity-30 transition-colors cursor-pointer">
                  <ImageWithFallback
                    src={content.image}
                    alt="Similar content"
                    className="w-12 h-16 object-cover rounded"
                    fallbackText="Another"
                  />
                  <div>
                    <h4 className="text-white text-sm font-medium">Another Title</h4>
                    <p className="text-zee5-text text-xs">Another Genre</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentDetailModal;
