"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxProps {
  isOpen: boolean;
  images: { url: string; title: string; category: string }[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({
  isOpen,
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    // Disable body scroll when lightbox is active
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm select-none"
        onClick={onClose}
      >
        {/* Top bar controls */}
        <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-50">
          <div className="text-white text-sm font-light tracking-widest uppercase">
            <span className="text-gold-500 font-medium">{currentImage.category}</span>
            <span className="mx-2 text-white/30">|</span>
            <span className="text-white/60">{currentIndex + 1} / {images.length}</span>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-all duration-300 cursor-pointer"
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main image container */}
        <div
          className="relative max-w-5xl max-h-[80vh] w-full h-full px-6 flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Previous Button */}
          <button
            onClick={onPrev}
            className="absolute left-6 md:left-12 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-all duration-300 cursor-pointer z-50"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Image */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="relative w-full h-full max-h-[75vh]"
          >
            <Image
              src={currentImage.url}
              alt={currentImage.title}
              fill
              priority
              className="object-contain"
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
          </motion.div>

          {/* Next Button */}
          <button
            onClick={onNext}
            className="absolute right-6 md:right-12 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-all duration-300 cursor-pointer z-50"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Info Overlay at the bottom */}
        <div className="absolute bottom-8 left-6 right-6 text-center select-none z-40" onClick={(e) => e.stopPropagation()}>
          <h3 className="font-serif text-lg text-white tracking-widest mb-1">{currentImage.title}</h3>
          <p className="text-xs text-luxury-gray-400 font-light">Promises Foto Studio • Captured in Elegance</p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
