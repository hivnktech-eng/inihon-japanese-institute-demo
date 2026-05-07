import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import { instituteData } from "../data/data";

const Testimonials = () => {
  const { testimonials } = instituteData;

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white overflow-hidden">
      <Container>
        <SectionHeading
          title="Voice of our Global Community"
          subtitle="Real outcomes from students who transformed their personal and professional lives through language mastery at iNihon."
        />

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="break-inside-avoid bg-neutral-50 rounded-2xl p-8 border border-neutral-200 shadow-sm hover:shadow-md transition-all duration-300 group"
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < testimonial.rating ? "text-accent fill-accent" : "text-neutral-200 fill-neutral-200"}
                  />
                ))}
              </div>

              <blockquote className="text-neutral-700 text-base italic leading-relaxed mb-8 relative">
                <span className="text-4xl text-primary-200 absolute -top-4 -left-2 opacity-50 font-serif leading-none">“</span>
                {testimonial.content}
              </blockquote>

              <div className="flex items-center gap-4 pt-6 border-t border-neutral-200/60">
                <div className="relative w-10 h-10 rounded-full overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <cite className="not-italic font-bold text-primary-900 text-sm">{testimonial.name}</cite>
                  <span className="text-neutral-400 text-[10px] font-bold uppercase tracking-widest">{testimonial.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
           <div className="inline-flex items-center gap-4 px-6 py-3 bg-primary-50 rounded-full border border-primary-100">
              <span className="text-primary-900 font-bold text-sm">Join 5,000+ satisfied graduates</span>
              <div className="flex -space-x-2">
                 {[1,2,3].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-neutral-200 overflow-hidden">
                       <Image src={`https://i.pravatar.cc/50?u=${i}`} alt="Student" width={24} height={24} />
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;
