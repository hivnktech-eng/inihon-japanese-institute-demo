"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Clock, BookOpen, CheckCircle } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import { instituteData } from "../data/data";

const Courses = () => {
  const { courses } = instituteData;

  return (
    <section id="courses" className="py-24 bg-gray-50">
      <Container>
        <SectionHeading
          title="Our Featured Courses"
          subtitle="Explore our comprehensive range of Japanese language programs tailored for every level."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wider z-10">
                  {course.level}
                </div>
                {course.isPopular && (
                  <div className="absolute top-4 right-4 bg-secondary text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg z-10">
                    Popular
                  </div>
                )}
              </div>

              <div className="p-8 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors font-outfit">
                  {course.title}
                </h3>
                <p className="text-gray-600 text-sm mb-6 line-clamp-2">
                  {course.description}
                </p>

                <div className="flex items-center gap-6 mb-6 py-4 border-y border-gray-100">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock size={16} className="text-secondary" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <BookOpen size={16} className="text-secondary" />
                    <span>JLPT Focused</span>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {course.features.slice(0, 3).map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle size={14} className="text-green-500" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
                  <div className="text-2xl font-bold text-primary">
                    {course.price}
                  </div>
                  <Button variant="outline" size="sm">Learn More</Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button size="lg" variant="secondary" className="px-12">
            View All Courses
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default Courses;
