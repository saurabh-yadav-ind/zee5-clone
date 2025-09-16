import React, { useState } from 'react';

const ImageWithFallback = ({ src, alt, className, fallbackText = "ZEE5" }) => {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    console.log(`Image failed to load: ${src}`);
    setImageError(true);
  };

  if (imageError) {
    return (
      <div className={`${className} bg-zee5-purple flex items-center justify-center text-white font-bold text-lg`}>
        {fallbackText}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={handleImageError}
      loading="lazy"
    />
  );
};

export default ImageWithFallback;
