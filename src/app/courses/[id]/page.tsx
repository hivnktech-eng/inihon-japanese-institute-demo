"use client";

import React, { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ChevronLeft, 
  Clock, 
  CheckCircle2, 
  Star, 
  ArrowRight,
  ShieldCheck,
  Globe,
  Award
} from "lucide-react";
import { instituteData } from "../../../data/data";
import Container from "../../../components/ui/Container";
import Button from "../../../components/ui/Button";
import { notFound } from "next/navigation";

export default function CourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const course = instituteData.courses.find((c) => c.id === id);

  if (!course) {
    notFound();
  }

  const otherCourses = instituteData.courses.filter((c) => c.id !== id).slice(0, 2);

  return (
    <div className="bg-white min-h-screen pt-24">
      {/* Hero Section */}
      <section className="relative py-12 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-primary-50/30 -z-10" />
        <Container>
          <Link 
            href="/#courses" 
            className="inline-flex items-center gap-2 text-primary-600 font-bold text-sm mb-8 hover:text-primary-900 transition-colors group"
          >
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Back to All Courses
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex gap-2 mb-6">
                <span className="bg-primary-900 text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  {course.level}
                </span>
                {course.isPopular && (
                  <span className="bg-accent text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    Best Seller
                  </span>
                )}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-primary-900 mb-8 font-display tracking-tight leading-[1.1]">
                {course.title}
              </h1>

              <p className="text-lg text-neutral-600 mb-10 leading-relaxed max-w-xl">
                {course.longDescription}
              </p>

              <div className="flex flex-wrap gap-6 mb-10 text-sm font-bold uppercase tracking-widest text-neutral-500">
                <div className="flex items-center gap-2">
                  <Clock size={20} className="text-primary-500" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star size={20} className="text-yellow-400 fill-yellow-400" />
                  <span>4.9/5 Rating</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="px-10 gap-2" onClick={() => window.location.href = "/#contact"}>
                  Enroll Now <ArrowRight size={20} />
                </Button>
                <div className="flex items-center gap-3 px-6 py-3">
                   <span className="text-2xl font-black text-primary-900">{course.price}</span>
                   <span className="text-neutral-400 text-xs font-bold uppercase tracking-tighter">Full Course Fee</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white"
            >
              <Image
                src={course.image}
                alt={course.title}
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Details Grid */}
      <section className="py-20">
        <Container>
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-primary-900 mb-10 font-display">What You&apos;ll Master</h2>
              <div className="grid sm:grid-cols-2 gap-6 mb-16">
                {course.features.map((feature, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4 p-6 bg-neutral-50 rounded-2xl border border-neutral-100 group hover:bg-white hover:shadow-xl hover:border-primary-100 transition-all duration-300"
                  >
                    <div className="mt-1 w-6 h-6 rounded-full bg-primary-900 flex items-center justify-center shrink-0">
                      <CheckCircle2 size={14} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary-950 mb-1">{feature}</h4>
                      <p className="text-xs text-neutral-500 font-medium uppercase tracking-widest">Core Module</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <h2 className="text-3xl font-bold text-primary-900 mb-10 font-display">Why Choose iNihon?</h2>
              <div className="space-y-6">
                 <div className="flex gap-6 p-8 bg-primary-900 rounded-[2rem] text-white">
                    <Award size={40} className="shrink-0 text-accent" />
                    <div>
                       <h3 className="text-xl font-bold mb-2">Government Recognized Certification</h3>
                       <p className="text-primary-100 opacity-80 leading-relaxed">Our certificates are recognized by major Japanese employers and educational institutions across the globe.</p>
                    </div>
                 </div>
                 <div className="flex gap-6 p-8 bg-neutral-900 rounded-[2rem] text-white">
                    <Globe size={40} className="shrink-0 text-primary-400" />
                    <div>
                       <h3 className="text-xl font-bold mb-2">Global Community Access</h3>
                       <p className="text-neutral-400 leading-relaxed">Join a network of 2,500+ students and alumni working and studying in Japan.</p>
                    </div>
                 </div>
              </div>
            </div>

            <aside className="space-y-8">
              <div className="bg-neutral-50 rounded-[2rem] p-8 border border-neutral-100 sticky top-32">
                <h3 className="text-xl font-bold text-primary-900 mb-6">Course Quick Facts</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                    <span className="text-neutral-500 font-medium">Duration</span>
                    <span className="font-bold text-primary-900">{course.duration}</span>
                  </div>
                  <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                    <span className="text-neutral-500 font-medium">Class Size</span>
                    <span className="font-bold text-primary-900">Max 12 Students</span>
                  </div>
                  <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                    <span className="text-neutral-500 font-medium">Instruction</span>
                    <span className="font-bold text-primary-900">Native Senseis</span>
                  </div>
                  <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                    <span className="text-neutral-500 font-medium">Mode</span>
                    <span className="font-bold text-primary-900">In-Person/Online</span>
                  </div>
                  <div className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                      <ShieldCheck className="text-green-600" size={24} />
                      <span className="text-sm font-bold text-neutral-700">Money-back Guarantee*</span>
                    </div>
                    <Button variant="accent" size="lg" className="w-full shadow-accent/20" onClick={() => window.location.href = "/#contact"}>
                      Reserve Your Spot
                    </Button>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Other Courses */}
      <section className="py-20 bg-neutral-50">
        <Container>
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-primary-900 mb-4 font-display">Explore Other Levels</h2>
              <p className="text-neutral-500">Discover more specialized Japanese programs.</p>
            </div>
            <Link href="/#courses">
               <Button variant="ghost" className="font-black tracking-widest uppercase text-xs">View All <ArrowRight size={16} className="ml-2" /></Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {otherCourses.map((other) => (
              <Link href={`/courses/${other.id}`} key={other.id} className="group">
                <div className="bg-white p-6 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-500 border border-neutral-100 flex gap-6">
                  <div className="relative w-32 h-32 rounded-2xl overflow-hidden shrink-0">
                    <Image
                      src={other.image}
                      alt={other.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary-500 mb-2 block">{other.level}</span>
                    <h3 className="text-xl font-bold text-primary-900 mb-2 group-hover:text-primary-600 transition-colors">{other.title}</h3>
                    <div className="flex items-center gap-4 text-xs font-bold text-neutral-400">
                       <span className="flex items-center gap-1"><Clock size={14} /> {other.duration}</span>
                       <span className="text-primary-900 font-black">{other.price}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
