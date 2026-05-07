"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-28 lg:pt-32 pb-20 overflow-hidden bg-white">
      {/* Background Texture */}
      <div className="absolute inset-0 bg-grid-subtle opacity-40 -z-10" />
      <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full bg-gradient-to-l from-primary-50/50 to-transparent -z-10" />
      
      {/* Decorative Blur */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary-200/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 -left-20 w-72 h-72 bg-accent/10 rounded-full blur-[100px] -z-10" />

      <Container className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-900 text-white rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-8 shadow-xl shadow-primary-900/10"
          >
            <Star size={12} className="fill-accent text-accent" />
            Ahmedabad&apos;s Premium Japanese Academy
          </motion.div>
          
          <h1 className="text-[clamp(2.5rem,7vw,5rem)] font-black text-primary-900 leading-[1.05] mb-8 font-display tracking-tight">
            Fluency <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-900 via-primary-700 to-primary-500">
              begins with
            </span> <br />
            one word.
          </h1>
          
          <p className="text-lg md:text-xl text-neutral-600 mb-10 max-w-xl leading-relaxed">
            Master the Japanese language with expert guidance. Experience immersive learning with native senseis and achieve JLPT success faster in the heart of Gujarat.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Button size="lg" className="px-10 gap-2 shadow-primary-900/20" onClick={() => window.location.href = "#courses"}>
              Explore Courses <ArrowRight size={20} />
            </Button>
            <Button variant="outline" size="lg" className="px-10 border-neutral-200 hover:border-primary-900 transition-colors" onClick={() => window.location.href = "#contact"}>
              Book Free Trial
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-4 sm:gap-8">
             <div className="flex flex-col">
                <span className="text-2xl font-black text-primary-900">2,500+</span>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Active Students</span>
             </div>
             <div className="flex flex-col">
                <span className="text-2xl font-black text-primary-900">98%</span>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">JLPT Success</span>
             </div>
             <div className="flex flex-col">
                <span className="text-2xl font-black text-primary-900">25+</span>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Native Senseis</span>
             </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(13,27,46,0.25)] aspect-[4/5] border-[12px] border-white">
            <Image
              src="https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=1200&auto=format&fit=crop"
              alt="iNihon Classroom Experience"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-950/60 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
               <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-white font-bold text-xs uppercase tracking-[0.2em]">Ahmedabad Batch: July 2026 Open</span>
               </div>
            </div>
          </div>
          
          {/* Floating Aesthetic Elements */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl -z-10" 
          />
          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary-400/20 rounded-full blur-3xl -z-10" 
          />
        </motion.div>
      </Container>
    </section>
  );
};

export default Hero;
