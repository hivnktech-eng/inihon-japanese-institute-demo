"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import { cn } from "../utils/cn";
import { instituteData } from "../data/data";

const Gallery = () => {
  const { gallery } = instituteData;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const modalRef = useRef<HTMLDivElement>(null);

  const categories = ["All", ...Array.from(new Set(gallery.map(item => item.category)))];
  
  const filteredGallery = activeCategory === "All" 
    ? gallery 
    : gallery.filter(item => item.category === activeCategory);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const navigate = useCallback((direction: number) => {
    if (selectedIndex === null) return;
    const newIndex = (selectedIndex + direction + filteredGallery.length) % filteredGallery.length;
    setSelectedIndex(newIndex);
  }, [selectedIndex, filteredGallery]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") navigate(1);
      if (e.key === "ArrowLeft") navigate(-1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, closeLightbox, navigate]);

  // Focus trap
  useEffect(() => {
    if (selectedIndex !== null && modalRef.current) {
      modalRef.current.focus();
    }
  }, [selectedIndex]);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white overflow-hidden">
      <Container>
        <SectionHeading
          title="Campus Life & Culture"
          subtitle="Explore the vibrant atmosphere at iNihon through our community events, cultural workshops, and student success stories."
        />

        {/* Filters - Segmented Control */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex p-1 bg-neutral-100 rounded-xl border border-neutral-200">
            {categories.map((category) => (
              <button
                key={category}
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-6 py-2 rounded-lg text-sm font-bold transition-all",
                  activeCategory === category
                    ? "bg-white text-primary-900 shadow-sm"
                    : "text-neutral-500 hover:text-neutral-700"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-style Editorial Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 auto-rows-[200px]" id="gallery-grid">
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, index) => {
              // Custom grid spans for editorial look
              const isLarge = index % 5 === 0;
              const isWide = index % 7 === 0 && !isLarge;
              
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className={cn(
                    "relative group cursor-pointer rounded-2xl overflow-hidden shadow-sm border border-neutral-100",
                    isLarge ? "col-span-2 row-span-2" : isWide ? "col-span-2 row-span-1" : "col-span-1 row-span-1"
                  )}
                  onClick={() => setSelectedIndex(index)}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-primary-950/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-6 backdrop-blur-[2px] z-10">
                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <span className="text-[10px] font-bold text-white/70 uppercase tracking-widest block mb-1">{item.category}</span>
                      <h4 className="text-white font-bold font-display">{item.title}</h4>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-primary-950/98 flex items-center justify-center p-4 lg:p-12"
              onClick={closeLightbox}
              role="dialog"
              aria-modal="true"
              aria-label={`Image: ${filteredGallery[selectedIndex].title}`}
              ref={modalRef}
              tabIndex={-1}
            >
              <div className="absolute top-8 right-8 flex gap-6 z-20">
                <span className="text-white/50 font-bold text-sm tracking-widest self-center">
                  {selectedIndex + 1} / {filteredGallery.length}
                </span>
                <button
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Navigation Arrows */}
              <button
                className="absolute left-8 w-14 h-14 hidden lg:flex items-center justify-center rounded-full bg-white/5 text-white hover:bg-white/10 transition-colors z-20"
                onClick={(e) => { e.stopPropagation(); navigate(-1); }}
                aria-label="Previous image"
              >
                <ChevronLeft size={32} />
              </button>
              <button
                className="absolute right-8 w-14 h-14 hidden lg:flex items-center justify-center rounded-full bg-white/5 text-white hover:bg-white/10 transition-colors z-20"
                onClick={(e) => { e.stopPropagation(); navigate(1); }}
                aria-label="Next image"
              >
                <ChevronRight size={32} />
              </button>

              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative max-w-6xl w-full h-full flex flex-col items-center justify-center gap-6"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative w-full flex-grow">
                  <Image
                    src={filteredGallery[selectedIndex].image}
                    alt={filteredGallery[selectedIndex].title}
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="text-center pb-4">
                  <h4 className="text-white text-2xl font-bold font-display mb-2">{filteredGallery[selectedIndex].title}</h4>
                  <p className="text-white/60 text-sm uppercase tracking-[0.2em] font-bold">{filteredGallery[selectedIndex].category}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
};

export default Gallery;
