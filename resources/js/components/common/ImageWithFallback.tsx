import React, { useState } from "react";

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

/**
 * Komponen gambar dengan fallback otomatis.
 * Jika gambar gagal dimuat, otomatis akan diganti dengan fallback.
 */
export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  fallbackSrc = "/images/fallback.jpg",
  alt = "image",
  className,
  ...props
}) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-xl bg-gray-100">
      {/* efek shimmer / loading */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-[shimmer_1.5s_infinite] rounded-xl" />
      )}

      <img
        {...props}
        src={imgSrc}
        alt={alt}
        className={`transition-opacity duration-700 ease-in-out ${isLoaded ? "opacity-100" : "opacity-0"} ${className}`}
        onError={() => setImgSrc(fallbackSrc)}
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  );
};

// Animasi shimmer
const style = document.createElement("style");
style.innerHTML = `
@keyframes shimmer {
  0% { background-position: -500px 0; }
  100% { background-position: 500px 0; }
}
`;
document.head.appendChild(style);
