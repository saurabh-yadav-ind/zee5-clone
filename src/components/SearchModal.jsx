import React, { useState, useEffect } from 'react';
import { trendingContent, popularMovies, webSeries } from '../data/content';
import ImageWithFallback from './ImageWithFallback';

const SearchModal = ({ isOpen, onClose, searchQuery }) => {
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Combine all content for search
  const allContent = [
    ...trendingContent.map(item => ({ ...item, category: 'Trending' })),
    ...popularMovies.map(item => ({ ...item, category: 'Movies' })),
    ...webSeries.map(item => ({ ...item, category: 'Web Series' }))
  ];

  useEffect(() => {
    if (searchQuery && searchQuery.length > 2) {
      setIsLoading(true);
      // Simulate API call delay
      setTimeout(() => {
        const results = allContent.filter(item => 
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (item.type && item.type.toLowerCase().includes(searchQuery.toLowerCase()))
        );
        setSearchResults(results);
        setIsLoading(false);
      }, 300);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center pt-20">
      <div className="bg-zee5-dark w-full max-w-4xl mx-4 rounded-lg shadow-2xl max-h-96 overflow-hidden">
        {/* Search Header */}
        <div className="p-4 border-b border-zee5-gray">
          <div className="flex items-center justify-between">
            <h3 className="text-white text-lg font-semibold">
              Search Results for "{searchQuery}"
            </h3>
            <button
              onClick={onClose}
              className="text-zee5-text hover:text-white text-xl"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
        </div>

        {/* Search Results */}
        <div className="p-4 max-h-80 overflow-y-auto">
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-zee5-purple"></div>
              <span className="ml-3 text-white">Searching...</span>
            </div>
          ) : searchResults.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {searchResults.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-zee5-gray hover:bg-opacity-30 transition-colors cursor-pointer"
                >
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-20 object-cover rounded"
                    fallbackText={item.title}
                  />
                  <div className="flex-1">
                    <h4 className="text-white font-semibold text-sm mb-1">
                      {item.title}
                    </h4>
                    <p className="text-zee5-text text-xs mb-1">
                      {item.type} • {item.category}
                    </p>
                    {item.rating && (
                      <div className="flex items-center">
                        <span className="text-yellow-400 text-xs">⭐</span>
                        <span className="text-zee5-text text-xs ml-1">{item.rating}</span>
                      </div>
                    )}
                  </div>
                  <button className="text-zee5-purple hover:text-white transition-colors">
                    <i className="fas fa-play"></i>
                  </button>
                </div>
              ))}
            </div>
          ) : searchQuery.length > 2 ? (
            <div className="text-center py-8">
              <i className="fas fa-search text-zee5-text text-4xl mb-4"></i>
              <p className="text-zee5-text">No results found for "{searchQuery}"</p>
              <p className="text-zee5-text text-sm mt-2">Try different keywords</p>
            </div>
          ) : (
            <div className="text-center py-8">
              <i className="fas fa-search text-zee5-text text-4xl mb-4"></i>
              <p className="text-zee5-text">Start typing to search for content</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
