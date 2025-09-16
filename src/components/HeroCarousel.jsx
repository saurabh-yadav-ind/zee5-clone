import React, { useState, useEffect } from 'react';
import { heroSlides } from '../data/content';
import ImageWithFallback from './ImageWithFallback';

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <div className="relative w-full h-[500px] mt-20 overflow-hidden">
      {/* Slides Container */}
      <div className="relative w-full h-full">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <ImageWithFallback
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
              fallbackText={slide.title}
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>
            
            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
              <div className="max-w-2xl">
                <h2 className="hero-title text-3xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg">
                  {slide.title}
                </h2>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-transparent text-white border border-white rounded-md px-6 py-3 text-lg font-semibold hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center">
                    <i className="fas fa-play mr-2"></i>
                    Watch
                  </button>
                  <button className="bg-zee5-purple text-white rounded-md px-6 py-3 text-lg font-semibold hover:bg-purple-600 transition-all duration-300 flex items-center justify-center">
                    <i className="fas fa-crown mr-2"></i>
                    Buy Plan
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-40 text-white rounded-full p-3 transition-all duration-300"
      >
        <i className="fas fa-chevron-left text-xl"></i>
      </button>
      
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-40 text-white rounded-full p-3 transition-all duration-300"
      >
        <i className="fas fa-chevron-right text-xl"></i>
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-zee5-purple w-8'
                : 'bg-white bg-opacity-50 hover:bg-opacity-75'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
