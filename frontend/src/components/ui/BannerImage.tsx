import React, { useState, useEffect } from 'react';
import { optimizeImageUrl } from '../../utils/imageOptimizer';

interface BannerImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackText?: string;
  width?: number;
}

const BannerImage: React.FC<BannerImageProps> = ({
  src,
  alt,
  className = '',
  fallbackText = 'Không có ảnh',
  width = 960,
}) => {
  const [imageError, setImageError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setImageError(false);
    setIsLoaded(false);
  }, [src]);

  const optimizedSrc = optimizeImageUrl(src, width);

  if (!optimizedSrc || imageError) {
    return (
      <div
        className={`flex items-center justify-center bg-[#EFE5C8] dark:bg-white/8 text-[#6D6E62] ${className}`}
      >
        <p className="text-xs font-bold">{fallbackText}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFE5C8]/60 dark:bg-white/5 ${className}`}>
      {!isLoaded && <div className="absolute inset-0 animate-pulse bg-[#EFE5C8] dark:bg-white/10" />}
      <img
        src={optimizedSrc}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        onError={() => setImageError(true)}
        onLoad={() => setIsLoaded(true)}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
};

export default BannerImage;
