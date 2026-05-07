"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronRight, Play, Globe } from "lucide-react";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import { instituteData } from "../data/data";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-gray-50 to-white">
      {/* Background Decorative Elements */}
      <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 left-[-5%] w-[300px] h-[300px] bg-secondary/10 rounded-full blur-3xl -z-10" />

      <Container className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-semibold mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            Enrollment Open for Summer 2026
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-primary leading-[1.1] mb-6 font-outfit">
            Master Japanese <br />
            <span className="text-secondary">With Confidence</span>
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
            {instituteData.description} Experience immersive learning with native senseis and achieve JLPT success faster.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="gap-2">
              Explore Courses <ChevronRight size={20} />
            </Button>
            <Button variant="outline" size="lg" className="gap-2">
              <Play size={20} className="fill-current" /> Free Demo
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="relative w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-gray-200">
                  <Image src={`https://i.pravatar.cc/100?u=${i}`} alt="Student" fill className="object-cover" />
                </div>
              ))}
            </div>
            <div>
              <p className="font-bold text-primary">5,000+ Students</p>
              <p className="text-sm text-gray-500">Trusted by learners worldwide</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
            <Image
              src="https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=1200&auto=format&fit=crop"
              alt="Japanese Culture"
              fill
              className="object-cover"
              priority
            />
          </div>
          
          {/* Floating Cards */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 glass p-6 rounded-2xl shadow-xl z-20 hidden md:block"
          >
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">98%</p>
              <p className="text-sm font-medium text-gray-600">JLPT Success</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -bottom-10 -left-10 glass p-6 rounded-2xl shadow-xl z-20 hidden md:block"
          >
            <div className="flex items-center gap-4">
              <div className="bg-secondary p-3 rounded-xl text-white">
                <Globe size={24} />
              </div>
              <div>
                <p className="font-bold text-primary">Native Senseis</p>
                <p className="text-sm text-gray-600">Expert Guidance</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Hero;
