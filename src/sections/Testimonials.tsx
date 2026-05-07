"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import { cn } from "../utils/cn";
import { instituteData } from "../data/data";

const Testimonials = () => {
  const { testimonials } = instituteData;
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <Container>
        <SectionHeading
          title="What Our Students Say"
          subtitle="Real stories from learners who achieved their Japanese language goals with iNihon."
        />

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute top-0 left-0 -translate-x-12 -translate-y-12 text-secondary/10 hidden md:block">
            <Quote size={120} />
          </div>

          <div className="relative z-10 bg-gray-50 rounded-[3rem] p-8 md:p-16 shadow-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: testimonials[activeIndex].rating }).map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="text-yellow-400 fill-yellow-400"
                        size={20}
                      />
                    ),
                  )}
                </div>

                <p className="text-xl md:text-2xl text-primary font-medium italic mb-10 leading-relaxed">
                  &ldquo;{testimonials[activeIndex].content}&rdquo;
                </p>

                <div className="flex flex-col items-center">
                  <div className="relative w-20 h-20 rounded-full border-4 border-white shadow-lg mb-4 overflow-hidden">
                    <Image
                      src={testimonials[activeIndex].avatar}
                      alt={testimonials[activeIndex].name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h4 className="font-bold text-lg text-primary">
                    {testimonials[activeIndex].name}
                  </h4>
                  <p className="text-secondary font-medium text-sm">
                    {testimonials[activeIndex].role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-4 mt-12">
              <button
                onClick={prev}
                className="p-3 rounded-full bg-white border border-gray-100 text-primary hover:bg-primary hover:text-white transition-all shadow-md"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={next}
                className="p-3 rounded-full bg-white border border-gray-100 text-primary hover:bg-primary hover:text-white transition-all shadow-md"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  activeIndex === i ? "w-8 bg-secondary" : "w-2 bg-gray-200",
                )}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;
