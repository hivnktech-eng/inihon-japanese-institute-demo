"use client";

import React from "react";
import { motion } from "framer-motion";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import { instituteData } from "../data/data";

const Process = () => {
  const { process } = instituteData;

  return (
    <section className="py-20 lg:py-28 bg-primary-950 text-white overflow-hidden relative">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-subtle opacity-10 -z-10" />

      <Container>
        <SectionHeading
          title="The Path to Mastery"
          subtitle="Our streamlined four-step process is engineered to take you from initial assessment to cultural fluency."
          light
        />

        <div className="relative mt-20">
          {/* Animated SVG Path (Desktop) */}
          <svg className="absolute top-24 left-0 w-full h-24 hidden lg:block -z-10" viewBox="0 0 1000 100" fill="none" preserveAspectRatio="none">
            <motion.path
              d="M0,50 Q250,0 500,50 T1000,50"
              stroke="white"
              strokeWidth="2"
              strokeDasharray="8 8"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.2 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </svg>

          <div className="grid lg:grid-cols-4 gap-12 lg:gap-8">
            {process.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative group text-left"
              >
                {/* Watermark Number */}
                <div className="absolute -top-12 -left-4 text-9xl font-black text-white/5 select-none transition-colors group-hover:text-primary-600/20 -z-10">
                  0{step.id}
                </div>
                
                <div className="pt-8">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary-400 block mb-4">Step 0{step.id}</span>
                  <h3 className="text-2xl font-bold mb-4 font-display text-white group-hover:text-primary-300 transition-colors">{step.title}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>

                {/* Mobile Divider */}
                {i < process.length - 1 && (
                  <div className="w-px h-12 bg-gradient-to-b from-white/10 to-transparent mt-8 lg:hidden" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-white/5 text-center">
           <p className="text-neutral-500 text-sm">
             Academic sessions commence monthly. <span className="text-primary-400 font-bold">Secure your assessment today.</span>
           </p>
        </div>
      </Container>
    </section>
  );
};

export default Process;
