import React from 'react';

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
}

interface ImageGalleryProps {
  images: ProductImage[];
  activeIndex: number;
  onSelectImage: (index: number) => void;
  isLoading: boolean;
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({
  images,
  activeIndex,
  onSelectImage,
  isLoading,
}) => {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-4 w-full" aria-busy="true" aria-label="Loading image gallery">
        {/* Main Hero Skeleton */}
        <div className="aspect-[4/5] w-full rounded-md bg-cream-dark/40 animate-pulse relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cream-light/30 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]" />
        </div>
        {/* Thumbnails Skeleton */}
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="aspect-square w-full rounded-md bg-cream-dark/40 animate-pulse relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cream-light/30 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const activeImage = images[activeIndex] || images[0];

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Hero Image Container */}
      <div className="group relative overflow-hidden rounded-md border border-espresso/10 bg-cream-light aspect-[4/5] w-full transition-shadow duration-300 hover:shadow-md">
        <img
          src={activeImage.url}
          alt={activeImage.alt}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute bottom-4 left-4 rounded bg-espresso/80 px-2 py-1 text-[10px] tracking-widest text-cream uppercase">
          Aurora Pour-Over
        </div>
      </div>

      {/* Thumbnails row */}
      <div className="grid grid-cols-3 gap-4" role="tablist" aria-label="Product thumbnails">
        {images.map((image, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={image.id}
              role="tab"
              aria-selected={isActive}
              aria-controls="product-hero-image"
              aria-label={`View ${image.alt}`}
              onClick={() => onSelectImage(index)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  onSelectImage((index + 1) % images.length);
                } else if (e.key === 'ArrowLeft') {
                  onSelectImage((index - 1 + images.length) % images.length);
                }
              }}
              className={`relative aspect-square w-full overflow-hidden rounded-md border bg-cream-light transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'border-copper ring-2 ring-copper/30 scale-[0.98]'
                  : 'border-espresso/10 hover:border-espresso/40 hover:scale-[1.02]'
              }`}
            >
              <img
                src={image.url}
                alt="" // Decorative in thumbnail since parent has descriptive label
                className="h-full w-full object-cover object-center transition-opacity duration-300"
              />
              {isActive && (
                <div className="absolute inset-0 bg-copper/5 pointer-events-none" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
