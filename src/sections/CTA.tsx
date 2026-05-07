import React from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import { instituteData } from "../data/data";

const CTA = () => {
  const { ctaContent } = instituteData;

  const benefits = [
    "Native Japanese Instructors",
    "Small Class Sizes (Max 8)",
    "JLPT-Focused Curriculum",
    "Cultural Immersion Events",
    "Job Placement Assistance",
  ];

  return (
    <section className="py-20 lg:py-28 bg-primary-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-subtle opacity-10 -z-10" />
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/5 to-transparent -z-10" />

      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block px-4 py-1.5 bg-white/10 text-white rounded-lg text-[11px] font-bold uppercase tracking-[0.2em] mb-8">
              Summer 2026 Enrollment Window
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 font-display leading-[1.1]">
              {ctaContent.title}
            </h2>
            
            <p className="text-xl text-white/70 mb-12 max-w-xl leading-relaxed">
              Join thousands of successful students and master Japanese with iNihon. Our Summer 2026 cohort is now accepting applications.
            </p>

            <div className="flex flex-wrap gap-6">
              <Link href="#contact">
                <Button 
                  variant="accent" 
                  size="lg" 
                  className="px-10"
                >
                  {ctaContent.buttonText}
                </Button>
              </Link>
              <Link href="#courses">
                <Button 
                  variant="ghost" 
                  size="lg" 
                  className="text-white hover:bg-white/10 px-10 border border-white/20"
                >
                  View Curricula
                </Button>
              </Link>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-10 lg:p-12">
             <h4 className="text-xl font-bold text-white mb-8 font-display">What your enrollment includes:</h4>
             <ul className="space-y-6">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-4 text-white/80">
                    <div className="w-6 h-6 rounded-full bg-primary-600 flex items-center justify-center shrink-0">
                      <CheckCircle2 size={16} className="text-white" />
                    </div>
                    <span className="font-medium">{benefit}</span>
                  </li>
                ))}
             </ul>
             
             <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between">
                <div>
                   <p className="text-2xl font-black text-white">40</p>
                   <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Spots Remaining</p>
                </div>
                <div className="text-right">
                   <p className="text-2xl font-black text-accent">10% OFF</p>
                   <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Early Bird Discount</p>
                </div>
             </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CTA;

