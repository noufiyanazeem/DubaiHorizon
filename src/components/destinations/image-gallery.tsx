"use client";

import Image from 'next/image';
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';

interface ImageGalleryProps {
  images: string[];
  altText: string;
}

export default function ImageGallery({ images, altText }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(images[0]);
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) {
    return <p>No images available.</p>;
  }
  
  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % images.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(images[nextIndex]);
  };

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    setCurrentIndex(prevIndex);
    setSelectedImage(images[prevIndex]);
  };


  return (
    <div className="space-y-4">
      <Card className="overflow-hidden shadow-lg">
        <CardContent className="p-0 relative aspect-[16/10]">
          <Image
            src={selectedImage}
            alt={`${altText} - main view`}
            layout="fill"
            objectFit="cover"
            className="transition-opacity duration-300 ease-in-out"
            data-ai-hint="travel destination"
          />
           {images.length > 1 && (
            <>
              <Button
                variant="outline"
                size="icon"
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white rounded-full"
                onClick={handlePrev}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white rounded-full"
                onClick={handleNext}
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </>
          )}
        </CardContent>
      </Card>
      {images.length > 1 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => {
                setSelectedImage(image);
                setCurrentIndex(index);
              }}
              className={cn(
                'overflow-hidden rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 aspect-square',
                image === selectedImage && 'ring-2 ring-primary ring-offset-2'
              )}
            >
              <Image
                src={image}
                alt={`${altText} - thumbnail ${index + 1}`}
                width={100}
                height={100}
                objectFit="cover"
                className="w-full h-full transition-transform hover:scale-105"
                data-ai-hint="travel thumbnail"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
