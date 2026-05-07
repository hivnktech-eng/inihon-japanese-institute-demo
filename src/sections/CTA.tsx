"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import { instituteData } from "../data/data";

const CTA = () => {
  const { ctaContent } = instituteData;

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-secondary -z-20" />
      
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl -z-10" />

      <Container>
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white text-secondary rounded-full font-bold text-sm mb-8 shadow-lg">
              <Sparkles size={16} /> Limited Time Offer
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 font-outfit">
              {ctaContent.title}
            </h2>
            
            <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
              {ctaContent.description} Start with a free trial and see why iNihon is the top choice for Japanese learners.
            </p>

            <div className="flex flex-wrap justify-center gap-6">
              <Button size="lg" className="bg-white text-secondary hover:bg-gray-100 px-12 text-xl font-bold">
                {ctaContent.buttonText}
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-secondary px-12 text-xl font-bold">
                Contact Sales
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default CTA;
