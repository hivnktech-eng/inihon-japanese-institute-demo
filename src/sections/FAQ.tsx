"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageSquare } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import { cn } from "../utils/cn";
import { instituteData } from "../data/data";

const FAQ = () => {
  const { faqs } = instituteData;
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  return (
    <section id="faq" className="py-20 lg:py-28 bg-neutral-50">
      <Container>
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about our academic standards, enrollment process, and student support services."
        />

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={cn(
                  "rounded-xl border transition-all duration-300 overflow-hidden",
                  isOpen
                    ? "bg-white border-primary-200 shadow-md border-l-4 border-l-primary-600"
                    : "bg-white border-neutral-200 hover:border-neutral-300",
                )}
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full flex items-center justify-between p-6 text-left"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                  id={`faq-btn-${faq.id}`}
                >
                  <span
                    className={cn(
                      "text-lg font-bold transition-colors font-display",
                      isOpen ? "text-primary-900" : "text-neutral-700",
                    )}
                  >
                    {faq.question}
                  </span>
                  <div
                    className={cn(
                      "shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300",
                      isOpen ? "rotate-180 bg-primary-900 text-white" : "bg-neutral-100 text-neutral-400",
                    )}
                  >
                    <ChevronDown size={18} />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                      <div className="px-6 pb-6 text-neutral-600 leading-relaxed border-t border-neutral-50 pt-4 text-base">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
           <div className="inline-flex flex-col md:flex-row items-center gap-6 p-8 bg-white rounded-2xl border border-neutral-200 shadow-sm max-w-2xl mx-auto">
              <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 shrink-0">
                 <MessageSquare size={24} />
              </div>
              <div className="text-left">
                 <h4 className="font-bold text-primary-900 mb-1">Still have questions?</h4>
                 <p className="text-sm text-neutral-500">Our admissions advisors are available for a one-on-one consultation to discuss your specific goals.</p>
              </div>
              <button 
                onClick={() => window.location.href = "#contact"}
                className="whitespace-nowrap font-bold text-primary-600 hover:text-primary-900 transition-colors flex items-center gap-2 group"
              >
                Chat with us <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
           </div>
        </div>
      </Container>
    </section>
  );
};

export default FAQ;
