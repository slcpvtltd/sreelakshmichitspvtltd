"use client";
import React, { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, Loader2, ImageOff } from "lucide-react";
import { CldImage } from "next-cloudinary";

export default function PhotoShowcase() {
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay()]);

  useEffect(() => {
    async function fetchImages() {
      try {
        setError(null);
        // The URL is correct for your cloud 'dk53bsbe'
        const response = await fetch(
          `https://res.cloudinary.com/dkx33fkae/image/list/gallery.json`,
          { cache: 'no-store' }
        );

        if (!response.ok) {
          // This happens if "Resource List" is disabled in Cloudinary settings
          throw new Error("Failed to fetch image list. Check settings.");
        }

        const data = await response.json();
        
        if (!data.resources || data.resources.length === 0) {
          throw new Error("No images found with the tag 'gallery'");
        }

        setImages(data.resources);
      } catch (err: any) {
        console.error("Cloudinary Error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchImages();
  }, []);

  // 1. Loading State
  if (loading) {
    return (
      <div className="h-64 flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-[#0051A1]" size={40} />
        <p className="text-gray-500 animate-pulse">Loading gallery...</p>
      </div>
    );
  }

  // 2. Error State
  if (error) {
    return (
      <div className="h-64 flex flex-col items-center justify-center text-red-500 gap-2">
        <ImageOff size={40} />
        <p className="font-medium">Gallery Error</p>
        <p className="text-sm text-gray-400">{error}</p>
      </div>
    );
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-light mb-12 text-[#505050]">
          Our <span className="text-[#0051A1] font-bold">Gallery</span>
        </h2>

        <div className="relative max-w-5xl mx-auto group">
          <div className="overflow-hidden rounded-2xl shadow-xl" ref={emblaRef}>
            <div className="flex">
              {images.map((img) => (
                <div className="flex-[0_0_100%] min-w-0 relative h-75 md:h-137.5" key={img.public_id}>
                  <CldImage
                    width="1200"
                    height="600"
                    src={img.public_id}
                    alt="Sreelakshmi Chits Gallery"
                    className="object-cover w-full h-full"
                    crop="fill"
                    gravity="auto" 
                    quality="auto" // Automatically compresses for speed
                    format="auto"
                  />
                </div>
              ))}
            </div>
          </div>

          <button onClick={() => emblaApi?.scrollPrev()} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10">
            <ChevronLeft className="text-[#0051A1]" />
          </button>
          <button onClick={() => emblaApi?.scrollNext()} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10">
            <ChevronRight className="text-[#0051A1]" />
          </button>
        </div>
      </div>
    </section>
  );
}
