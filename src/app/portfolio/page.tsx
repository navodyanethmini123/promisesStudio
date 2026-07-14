"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Transition from "@/components/Transition";
import Lightbox from "@/components/Lightbox";

const CATEGORIES = [
  "All",
  "Weddings",
  "Pre Wedding",
  "Engagement",
  "Birthday",
  "Baby Shoot",
  "Maternity",
  "Fashion",
  "Commercial",
];

const GALLERY_IMAGES = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop",
    title: "Vows in the Sun",
    category: "Weddings",
    aspect: "aspect-[3/4]",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=800&auto=format&fit=crop",
    title: "Chiffon Editorial",
    category: "Fashion",
    aspect: "aspect-[1/1]",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=800&auto=format&fit=crop",
    title: "Angelic Dreams",
    category: "Baby Shoot",
    aspect: "aspect-[3/4]",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=800&auto=format&fit=crop",
    title: "The Eternal Woods",
    category: "Pre Wedding",
    aspect: "aspect-[16/9]",
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?q=80&w=800&auto=format&fit=crop",
    title: "Sparkling Promise",
    category: "Engagement",
    aspect: "aspect-[3/4]",
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop",
    title: "Glow of Motherhood",
    category: "Maternity",
    aspect: "aspect-[1/1]",
  },
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop",
    title: "Altar Romance",
    category: "Weddings",
    aspect: "aspect-[3/4]",
  },
  {
    id: 8,
    url: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=800&auto=format&fit=crop",
    title: "Candlelit Wishes",
    category: "Birthday",
    aspect: "aspect-[16/9]",
  },
  {
    id: 9,
    url: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=800&auto=format&fit=crop",
    title: "Studio Focus",
    category: "Commercial",
    aspect: "aspect-[3/4]",
  },
  {
    id: 10,
    url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop",
    title: "Avant-Garde Studio",
    category: "Fashion",
    aspect: "aspect-[3/4]",
  },
  {
    id: 11,
    url: "https://images.unsplash.com/photo-1519225495810-7512c696505a?q=80&w=800&auto=format&fit=crop",
    title: "Golden Hour Embrace",
    category: "Pre Wedding",
    aspect: "aspect-[3/4]",
  },
  {
    id: 12,
    url: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop",
    title: "Laughter and Love",
    category: "Engagement",
    aspect: "aspect-[16/9]",
  },
  {
    id: 13,
    url: "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop",
    title: "Carnival Celebration",
    category: "Birthday",
    aspect: "aspect-[1/1]",
  },
  {
    id: 14,
    url: "https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=800&auto=format&fit=crop",
    title: "Tiny Miracles",
    category: "Baby Shoot",
    aspect: "aspect-[3/4]",
  },
  {
    id: 15,
    url: "https://images.unsplash.com/photo-1590075865003-e48277adc558?q=80&w=800&auto=format&fit=crop",
    title: "Serene Maternity",
    category: "Maternity",
    aspect: "aspect-[3/4]",
  },
  {
    id: 16,
    url: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=800&auto=format&fit=crop",
    title: "Premium Product Silhouette",
    category: "Commercial",
    aspect: "aspect-[16/9]",
  },
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  // Filter images based on category selection
  const filteredImages = selectedCategory === "All"
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter((img) => img.category === selectedCategory);

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setLightboxIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <Transition>
      <div className="bg-[#0B0B0B] min-h-screen py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="text-gold-500 text-xs uppercase tracking-widest block mb-4">
              Our Portfolios
            </span>
            <h1 className="font-serif text-4xl md:text-6xl text-white tracking-wider font-light mb-6">
              The Fine Art Gallery
            </h1>
            <p className="max-w-xl mx-auto text-sm text-luxury-gray-400 font-light leading-relaxed">
              Explore our curated selection of luxury moments, editorial lookbooks, and heartwarming family celebrations captured in cinematic light.
            </p>
          </div>

          {/* Categories Filter */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-16 max-w-4xl mx-auto border-b border-white/5 pb-8">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2.5 text-xs tracking-widest uppercase transition-all duration-300 relative rounded-none cursor-pointer ${
                    isSelected ? "text-[#0B0B0B]" : "text-luxury-gray-300 hover:text-gold-500"
                  }`}
                >
                  <span className="relative z-10 font-medium">{category}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="activeFilterBg"
                      className="absolute inset-0 bg-gold-500 z-0"
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Masonry Columns */}
          <motion.div
            layout
            className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setLightboxIndex(index)}
                  className={`break-inside-avoid relative overflow-hidden group border border-white/5 bg-luxury-gray-900 cursor-pointer ${image.aspect}`}
                >
                  <Image
                    src={image.url}
                    alt={image.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                    <span className="text-gold-500 text-xs uppercase tracking-widest font-medium mb-1">
                      {image.category}
                    </span>
                    <h3 className="font-serif text-lg text-white tracking-wider font-light">
                      {image.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Lightbox Overlay */}
          <Lightbox
            isOpen={lightboxIndex >= 0}
            images={filteredImages}
            currentIndex={lightboxIndex}
            onClose={() => setLightboxIndex(-1)}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        </div>
      </div>
    </Transition>
  );
}
