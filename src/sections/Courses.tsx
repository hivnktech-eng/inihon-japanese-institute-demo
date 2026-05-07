import React from "react";
import Image from "next/image";
import { Clock, BookOpen, ChevronRight } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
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
    <section id="courses" className="py-20 lg:py-28 bg-neutral-50">
      <Container>
        <SectionHeading
          title="Academic Programs & Courses"
          subtitle="Precision-engineered curricula designed for rapid acquisition and professional mastery of the Japanese language."
        />

        {/* Level Progression Strip */}
        <div className="mb-20 max-w-4xl mx-auto px-4">
           <div className="relative flex justify-between items-center">
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-neutral-200 -z-10 -translate-y-1/2"></div>
              {jlptLevels.map((item) => (
                <div key={item.level} className="flex flex-col items-center gap-3">
                   <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold text-sm transition-all duration-300 ${item.current ? 'bg-primary-900 border-primary-900 text-white shadow-lg' : 'bg-white border-neutral-200 text-neutral-400'}`}>
                      {item.level}
                   </div>
                   <span className={`text-[10px] font-bold uppercase tracking-wider ${item.current ? 'text-primary-900' : 'text-neutral-400'}`}>{item.label}</span>
                </div>
              ))}
           </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, i) => (
            <div
              key={course.id}
              className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-neutral-200 flex flex-col ${i === 0 ? 'md:col-span-2 lg:col-span-3 lg:flex-row' : ''}`}
            >
              <div className={`relative overflow-hidden ${i === 0 ? 'lg:w-2/5 h-80 lg:h-auto' : 'h-48'}`}>
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                   <div className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-lg text-[10px] font-bold text-primary-900 uppercase tracking-widest border border-neutral-200 shadow-sm">
                    {course.level}
                  </div>
                  {course.isPopular && (
                    <div className="bg-accent text-white px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest shadow-lg">
                      Popular
                    </div>
                  )}
                </div>
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-lg text-lg font-black text-accent border border-neutral-200 shadow-sm">
                  {course.price}
                </div>
              </div>

              <div className={`p-8 flex flex-col flex-grow ${i === 0 ? 'lg:w-3/5' : ''}`}>
                <div className="flex-grow">
                  <h3 className={`font-display font-bold text-primary-900 mb-4 transition-colors group-hover:text-primary-600 ${i === 0 ? 'text-3xl' : 'text-xl'}`}>
                    {course.title}
                  </h3>
                  <p className="text-neutral-600 text-sm mb-8 leading-relaxed line-clamp-2">
                    {course.description}
                  </p>

                  <div className="flex flex-wrap gap-x-6 gap-y-3 mb-8 text-[11px] font-bold uppercase tracking-widest text-neutral-400">
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-primary-400" />
                      <span>{course.duration} Intensive</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BookOpen size={16} className="text-primary-400" />
                      <span>JLPT Assessment</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {course.features.slice(0, 4).map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-xs text-neutral-500 font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary-300" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-neutral-100 flex items-center justify-between">
                  <Button variant="primary" size="md" className="group/btn gap-2">
                    Enroll Now <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                  <button className="text-sm font-bold text-neutral-400 hover:text-primary-600 transition-colors">Course Syllabus</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Button variant="outline" size="lg" className="px-12">
            Explore All 12+ Specializations
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default Courses;
