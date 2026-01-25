import { useState } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  fallback: React.ReactNode;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export default function ImageWithFallback({ 
  src, 
  alt, 
  fallback, 
  className = '', 
  loading = 'lazy' 
}: ImageWithFallbackProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  if (imageError) {
    return <div className={className}>{fallback}</div>;
  }

  return (
    <div className={`relative ${className}`}>
      {!imageLoaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-indigo-100 animate-pulse rounded-2xl" />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        onError={handleImageError}
        onLoad={handleImageLoad}
        className={`w-full h-full object-cover rounded-2xl transition-opacity duration-300 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}