'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

interface MediaItem {
  url: string;
  type: 'image' | 'video' | 'virtual_tour';
  isPrimary?: boolean;
  caption?: string;
}

interface PropertyGalleryProps {
  media: MediaItem[];
}

export default function PropertyGallery({ media }: PropertyGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (!media || media.length === 0) {
    return (
      <div className="h-96 bg-gray-200 flex items-center justify-center">
        <span className="text-gray-500">No images available</span>
      </div>
    );
  }

  const currentMedia = media[currentIndex];

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? media.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === media.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToImage = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative">
      {/* Main Gallery */}
      <div className={`${isFullscreen ? 'fixed inset-0 z-50 bg-black' : 'relative h-96 md:h-[500px]'}`}>
        {/* Main Media */}
        <div className="h-full w-full relative">
          {currentMedia.type === 'image' ? (
            <img
              src={currentMedia.url}
              alt={`Property image ${currentIndex + 1}`}
              className="h-full w-full object-cover"
            />
          ) : currentMedia.type === 'video' ? (
            <video
              src={currentMedia.url}
              controls
              className="h-full w-full object-cover"
            />
          ) : (
            <iframe
              src={currentMedia.url}
              className="h-full w-full"
              allowFullScreen
            />
          )}

          {/* Navigation Arrows */}
          {media.length > 1 && (
            <>
              <button
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          {/* Fullscreen Toggle */}
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded"
          >
            <Maximize2 className="h-5 w-5" />
          </button>

          {/* Counter */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
            {currentIndex + 1} / {media.length}
          </div>
        </div>

        {/* Caption */}
        {currentMedia.caption && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <p className="text-white">{currentMedia.caption}</p>
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {media.length > 1 && (
        <div className="mt-4 px-4">
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {media.map((item, index) => (
              <button
                key={index}
                onClick={() => goToImage(index)}
                className={`flex-shrink-0 h-20 w-32 rounded-lg overflow-hidden border-2 ${
                  index === currentIndex
                    ? 'border-primary'
                    : 'border-transparent'
                }`}
              >
                {item.type === 'image' ? (
                  <img
                    src={item.url}
                    alt={`Thumbnail ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                ) : item.type === 'video' ? (
                  <div className="h-full w-full bg-gray-800 flex items-center justify-center">
                    <div className="text-white">Video</div>
                  </div>
                ) : (
                  <div className="h-full w-full bg-purple-800 flex items-center justify-center">
                    <div className="text-white">3D Tour</div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Close Fullscreen */}
      {isFullscreen && (
        <button
          onClick={() => setIsFullscreen(false)}
          className="fixed top-4 right-4 z-50 bg-white text-black px-4 py-2 rounded-lg"
        >
          Close
        </button>
      )}
    </div>
  );
}