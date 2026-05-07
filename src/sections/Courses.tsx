import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, BookOpen, ChevronRight, CheckCircle2 } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import { cn } from "../utils/cn";
import { instituteData } from "../data/data";

const Courses = () => {
  const { courses } = instituteData;

  const jlptLevels = [
    { level: "N5", label: "Beginner", current: true },
    { level: "N4", label: "Elementary", current: true },
    { level: "N3", label: "Intermediate", current: true },
    { level: "N2", label: "Upper-Int.", current: true },
    { level: "N1", label: "Advanced", current: false },
  ];

  return (
    <section id="courses" className="py-20 lg:py-32 bg-neutral-50 overflow-hidden">
      <Container>
        <SectionHeading
          title="Academic Programs & Courses"
          subtitle="Precision-engineered curricula designed for rapid acquisition and professional mastery of the Japanese language."
        />

        {/* Level Progression Strip */}
        <div className="mb-24 max-w-4xl mx-auto px-4">
           <div className="relative flex justify-between items-center">
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-neutral-200 -z-10 -translate-y-1/2"></div>
              {jlptLevels.map((item) => (
                <div key={item.level} className="flex flex-col items-center gap-3">
                   <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-full border-2 flex items-center justify-center font-bold text-xs sm:text-sm transition-all duration-500 ${item.current ? 'bg-primary-900 border-primary-900 text-white shadow-xl scale-110' : 'bg-white border-neutral-200 text-neutral-400 hover:border-primary-300'}`}>
                      {item.level}
                   </div>
                   <span className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-wider ${item.current ? 'text-primary-900' : 'text-neutral-400'}`}>{item.label}</span>
                </div>
              ))}
           </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {courses.map((course, i) => (
            <div
              key={course.id}
              className={`group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 border border-neutral-100 flex flex-col ${i === 0 ? 'md:col-span-2 lg:col-span-3 lg:flex-row' : ''}`}
            >
              <div className={`relative overflow-hidden ${i === 0 ? 'lg:w-[45%] h-80 lg:h-auto' : 'h-64'}`}>
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute top-6 left-6 flex gap-2">
                   <div className="bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold text-primary-900 uppercase tracking-widest border border-white/20 shadow-lg">
                    {course.level}
                  </div>
                  {course.isPopular && (
                    <div className="bg-accent text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
                      Most Popular
                    </div>
                  )}
                </div>
                <div className="absolute bottom-6 right-6 bg-primary-900/90 backdrop-blur-md px-5 py-2 rounded-2xl text-xl font-black text-white border border-white/10 shadow-2xl">
                  {course.price}
                </div>
              </div>

              <div className={`p-8 sm:p-10 flex flex-col flex-grow ${i === 0 ? 'lg:w-[55%]' : ''}`}>
                <div className="flex-grow">
                  <h3 className={`font-display font-bold text-primary-900 mb-4 transition-colors group-hover:text-primary-600 tracking-tight ${i === 0 ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>
                    {course.title}
                  </h3>
                  <p className="text-neutral-500 text-base mb-8 leading-relaxed line-clamp-2 sm:line-clamp-none">
                    {course.description}
                  </p>

                  <div className="flex flex-wrap gap-x-8 gap-y-4 mb-10 text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                    <div className="flex items-center gap-2.5">
                      <Clock size={18} className="text-primary-500" />
                      <span className="text-neutral-600">{course.duration} Intensive</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <BookOpen size={18} className="text-primary-500" />
                      <span className="text-neutral-600">JLPT Focused</span>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 mb-10">
                    {course.features.slice(0, 4).map((feature) => (
                      <div key={feature} className="flex items-center gap-3 text-sm text-neutral-600">
                        <CheckCircle2 size={16} className="text-primary-400 shrink-0" />
                        <span className="font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={cn(
                  "pt-8 border-t border-neutral-50 grid gap-4",
                  i === 0 
                    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2" 
                    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
                )}>
                  <Link href="#contact" className="w-full">
                    <Button variant="primary" size="lg" className="w-full whitespace-nowrap group/btn gap-2 shadow-primary-900/20">
                      Enroll Now <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Link href={`/courses/${course.id}`} className="w-full">
                    <Button variant="outline" size="lg" className="w-full whitespace-nowrap group/details border-neutral-200 hover:border-primary-900 hover:text-primary-900 transition-all duration-300">
                      View Syllabus
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Button variant="ghost" size="lg" className="px-12 text-primary-600 hover:text-primary-900 font-black tracking-widest uppercase text-sm">
            Discover Advanced Programs <ChevronRight size={20} className="ml-2" />
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default Courses;
