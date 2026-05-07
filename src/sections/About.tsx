import React from "react";
import Image from "next/image";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import { instituteData } from "../data/data";

const About = () => {
  const { mission, vision, stats } = instituteData;

  return (
    <section id="about" className="py-20 lg:py-28 bg-white overflow-hidden">
      <Container>
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          <div className="lg:col-span-7">
            <SectionHeading
              title="Editorial Excellence in Language Education"
              subtitle="iNihon is more than a school. We are a cultural bridge designed to empower the next generation of global citizens with precision and purpose."
              align="left"
              className="mb-12"
            />
            
            <div className="space-y-12 mb-16">
              <div className="relative pl-8 border-l-4 border-primary-600">
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-neutral-400 block mb-2">Our Mission</span>
                <p className="text-xl text-primary-900 font-medium leading-relaxed">
                  {mission}
                </p>
              </div>
              
              <div className="relative pl-8 border-l-4 border-primary-200">
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-neutral-400 block mb-2">Our Vision</span>
                <p className="text-xl text-neutral-700 leading-relaxed">
                  {vision}
                </p>
              </div>

              <div className="pt-8 border-t border-neutral-100 flex flex-wrap gap-x-12 gap-y-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-neutral-400 block mb-1">Established</span>
                  <span className="text-lg font-bold text-primary-900">Ahmedabad, 2018</span>
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-neutral-400 block mb-1">Representing</span>
                  <span className="text-lg font-bold text-primary-900">15+ Countries</span>
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-neutral-400 block mb-1">Community</span>
                  <span className="text-lg font-bold text-primary-900">5,000+ Alumni</span>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden h-80 shadow-xl group">
              <Image
                src="https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=1000&auto=format&fit=crop"
                alt="iNihon Modern Classroom"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-primary-900/10 mix-blend-multiply" />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-12 lg:pt-8">
            <div className="space-y-8">
              <h4 className="text-sm font-bold uppercase tracking-[0.1em] text-neutral-400">Institutional Impact</h4>
              <div className="divide-y divide-neutral-100">
                {stats.map((stat) => (
                  <div key={stat.label} className="py-8 flex items-baseline gap-6 group">
                    <span className="text-5xl lg:text-6xl font-black text-primary-900 font-display transition-transform group-hover:scale-110 duration-300 origin-left">
                      {stat.value}{stat.suffix}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-primary-600 uppercase tracking-wider">{stat.label}</span>
                      <span className="text-xs text-neutral-400 mt-1">Verified annual academic data</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary-50 p-8 rounded-2xl border border-primary-100">
              <p className="text-sm text-primary-900/80 leading-relaxed italic">
                &quot;We don&apos;t just teach grammar. We build the confidence required to navigate Japanese society with precision.&quot;
              </p>
              <div className="mt-4 flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-primary-900 flex items-center justify-center text-[10px] font-black text-white">日</div>
                 <span className="text-xs font-bold text-primary-900">iNihon Academic Board</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default About;
