import { useState } from "react";

interface ImageWithShimmerProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  width: number;
  height: number;
}

const ImageWithShimmer = ({ src, alt, width, height, className, ...props }: ImageWithShimmerProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div 
      className={`relative inline-block overflow-hidden ${className || ''}`} 
      style={{ width, height }}
    >
      {!isLoaded && (
        <div className="absolute inset-0 bg-gray-200">
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/50 to-transparent animate-shimmer" />
        </div>
      )}
      
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        {...props}
      />
    </div>
  );
};

export default ImageWithShimmer;
