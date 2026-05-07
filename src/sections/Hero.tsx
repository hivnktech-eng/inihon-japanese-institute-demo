"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import { instituteData } from "../data/data";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 lg:pt-32 overflow-hidden bg-white">
      {/* Background Texture */}
      <div className="absolute inset-0 bg-grid-subtle opacity-40 -z-10" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-50/50 to-transparent -z-10" />

      <Container className="grid lg:grid-cols-12 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block text-[11px] font-bold uppercase tracking-[0.15em] text-neutral-500 mb-6"
          >
            Japanese Language Institute · Founded 2011
          </motion.div>
          
          <h1 className="text-[clamp(2.5rem,8vw,5.5rem)] font-black text-primary-900 leading-[1] mb-8 font-display tracking-tight">
            Fluency <br />
            begins with <br />
            one word.
          </h1>
          
          <p className="text-lg md:text-xl text-neutral-600 mb-10 max-w-xl leading-relaxed">
            Master the Japanese language with expert guidance. Experience immersive learning with native senseis and achieve JLPT success faster.
          </p>

          <div className="flex flex-wrap gap-4 mb-16">
            <Button size="lg" className="px-10" onClick={() => window.location.href = "#courses"}>
              Explore Courses
            </Button>
            <Button variant="outline" size="lg" className="px-10" onClick={() => window.location.href = "#contact"}>
              Free Trial Class
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
             <div className="flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-full border border-primary-100">
                <span className="text-primary-900 font-bold text-sm">5,000+ Students</span>
             </div>
             <div className="flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-full border border-primary-100">
                <span className="text-primary-900 font-bold text-sm">98% JLPT Success</span>
             </div>
             <div className="flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-full border border-primary-100">
                <span className="text-primary-900 font-bold text-sm">50+ Native Senseis</span>
             </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative"
        >
          <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5] border-8 border-white">
            <Image
              src="https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=1200&auto=format&fit=crop"
              alt="iNihon Classroom Experience"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
               <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-white font-bold text-sm uppercase tracking-widest">Enrollment Open — Summer 2026</span>
               </div>
            </div>
          </div>
          
          {/* Subtle decoration */}
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary-600/5 rounded-full blur-3xl -z-10" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-accent/5 rounded-full blur-2xl -z-10" />
        </motion.div>
      </Container>
    </section>
  );
};

export default Hero;
