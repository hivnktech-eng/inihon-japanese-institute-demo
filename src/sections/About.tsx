"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import { instituteData } from "../data/data";

const About = () => {
  const { mission, vision, stats } = instituteData;

  return (
    <section id="about" className="py-24 bg-white">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeading
              title="About iNihon Institute"
              subtitle="We are more than just a language school. We are your partner in discovering Japan."
              align="left"
              className="mb-8"
            />
            <p className="text-gray-600 mb-6 leading-relaxed">
              Founded in 2011, iNihon has grown from a small local classroom to a world-renowned Japanese language institute. Our methodology combines rigorous academic standards with practical, real-world application.
            </p>
            
            <div className="space-y-4 mb-10">
              <div className="flex gap-4">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Our Mission</h4>
                  <p className="text-sm text-gray-600">{mission}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Our Vision</h4>
                  <p className="text-sm text-gray-600">{vision}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-8 rounded-3xl bg-gray-50 border border-gray-100 text-center hover:shadow-lg transition-shadow"
              >
                <h3 className="text-4xl font-bold text-secondary mb-2 font-outfit">
                  {stat.value}{stat.suffix}
                </h3>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
            
            <div className="col-span-2 relative mt-6 rounded-3xl overflow-hidden h-64 shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=1000&auto=format&fit=crop"
                alt="Classroom"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-primary/20 z-10" />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default About;
