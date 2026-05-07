"use client";

import React from "react";
import { motion } from "framer-motion";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import { instituteData } from "../data/data";

const Process = () => {
  const { process } = instituteData;

  return (
    <section className="py-24 bg-primary text-white overflow-hidden">
      <Container>
        <SectionHeading
          title="How to Get Started"
          subtitle="Your journey to mastering Japanese is just four simple steps away."
          light
        />

        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/10 -translate-y-1/2 hidden lg:block" />

          <div className="grid lg:grid-cols-4 gap-12 relative z-10">
            {process.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="relative mb-8 inline-block">
                  <div className="w-20 h-20 rounded-2xl bg-white text-primary text-2xl font-bold flex items-center justify-center mx-auto shadow-xl group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                    {step.id}
                  </div>
                  <div className="absolute -inset-2 bg-white/5 rounded-3xl blur-md -z-10 group-hover:bg-secondary/20 transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-4 font-outfit">{step.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Process;
