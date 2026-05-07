"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MapPin, Phone, Mail, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import { cn } from "../utils/cn";
import { instituteData } from "../data/data";

const Contact = () => {
  const { contact } = instituteData;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", course: "Beginner (N5)", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateField = (name: string, value: string) => {
    let error = "";
    if (!value) error = "This field is required";
    else if (name === "email" && !/\S+@\S+\.\S+/.test(value)) error = "Please enter a valid email";
    setErrors(prev => ({ ...prev, [name]: error }));
    return !error;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const isNameValid = validateField("name", formData.name);
    const isEmailValid = validateField("email", formData.email);
    const isMessageValid = validateField("message", formData.message);

    if (!isNameValid || !isEmailValid || !isMessageValid) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ name: "", email: "", course: "Beginner (N5)", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) validateField(name, value);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white overflow-hidden">
      <Container>
        <SectionHeading
          title="Admissions & Inquiries"
          subtitle="Our global admissions team is ready to assist you with course selection, visa documentation, and campus orientation."
        />

        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Contact Details & Map */}
          <div className="lg:col-span-5 space-y-12">
            <div className="grid grid-cols-1 gap-8">
               <div className="flex gap-6 group">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600 shrink-0 border border-primary-100 group-hover:bg-primary-900 group-hover:text-white transition-all duration-300">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 block mb-1">Campus Location</span>
                    <p className="font-bold text-primary-900">{contact.address}</p>
                  </div>
               </div>

               <div className="flex gap-6 group">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600 shrink-0 border border-primary-100 group-hover:bg-primary-900 group-hover:text-white transition-all duration-300">
                    <Phone size={24} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 block mb-1">Direct Line</span>
                    <p className="font-bold text-primary-900">{contact.phone}</p>
                  </div>
               </div>

               <div className="flex gap-6 group">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600 shrink-0 border border-primary-100 group-hover:bg-primary-900 group-hover:text-white transition-all duration-300">
                    <Mail size={24} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 block mb-1">Admissions Email</span>
                    <p className="font-bold text-primary-900">{contact.email}</p>
                  </div>
               </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden h-72 shadow-lg border border-neutral-200">
                <iframe
                  src={contact.mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="iNihon Campus Location Map"
                ></iframe>
                <div className="absolute bottom-4 left-4">
                   <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg text-xs font-bold text-primary-900 shadow-md border border-neutral-200 flex items-center gap-2 hover:bg-white transition-all"
                   >
                     View in Google Maps <ChevronRight size={14} />
                   </a>
                </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="bg-neutral-50 p-8 lg:p-12 rounded-3xl border border-neutral-200 relative overflow-hidden">
               <AnimatePresence mode="wait">
                 {isSuccess ? (
                   <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-12"
                   >
                     <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                       <CheckCircle2 size={40} />
                     </div>
                     <h3 className="text-3xl font-bold text-primary-900 mb-4 font-display">Inquiry Received</h3>
                     <p className="text-neutral-600 max-w-sm mx-auto mb-10">
                       Our admissions board has received your request. An academic advisor will contact you within one business day.
                     </p>
                     <Button variant="outline" onClick={() => setIsSuccess(false)}>Send Another Inquiry</Button>
                   </motion.div>
                 ) : (
                   <motion.form 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit} 
                    className="space-y-6"
                   >
                     <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                           <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-neutral-500 ml-1">Full Name</label>
                           <input
                             id="name"
                             name="name"
                             type="text"
                             value={formData.name}
                             onChange={handleChange}
                             onBlur={() => validateField("name", formData.name)}
                             className={cn(
                               "w-full px-5 py-3 rounded-xl border bg-white focus:ring-4 outline-none transition-all text-base",
                               errors.name ? "border-red-300 focus:ring-red-50" : "border-neutral-200 focus:border-primary-600 focus:ring-primary-50"
                             )}
                             placeholder="Takashi Suzuki"
                           />
                           {errors.name && <p className="text-red-500 text-[10px] font-bold ml-1 flex items-center gap-1 mt-1"><AlertCircle size={10} /> {errors.name}</p>}
                        </div>
                        <div className="space-y-2">
                           <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-neutral-500 ml-1">Institutional Email</label>
                           <input
                             id="email"
                             name="email"
                             type="email"
                             value={formData.email}
                             onChange={handleChange}
                             onBlur={() => validateField("email", formData.email)}
                             className={cn(
                               "w-full px-5 py-3 rounded-xl border bg-white focus:ring-4 outline-none transition-all text-base",
                               errors.email ? "border-red-300 focus:ring-red-50" : "border-neutral-200 focus:border-primary-600 focus:ring-primary-50"
                             )}
                             placeholder="name@university.com"
                           />
                           {errors.email && <p className="text-red-500 text-[10px] font-bold ml-1 flex items-center gap-1 mt-1"><AlertCircle size={10} /> {errors.email}</p>}
                        </div>
                     </div>

                     <div className="space-y-2">
                        <label htmlFor="course" className="text-xs font-bold uppercase tracking-widest text-neutral-500 ml-1">Area of Interest</label>
                        <select 
                          id="course"
                          name="course"
                          value={formData.course}
                          onChange={handleChange}
                          className="w-full px-5 py-3 rounded-xl border border-neutral-200 bg-white focus:border-primary-600 focus:ring-4 focus:ring-primary-50 outline-none transition-all appearance-none cursor-pointer"
                        >
                          <option>Beginner (N5)</option>
                          <option>Elementary (N4)</option>
                          <option>Intermediate (N3)</option>
                          <option>Advanced (N2/N1)</option>
                          <option>Business Specialization</option>
                        </select>
                     </div>

                     <div className="space-y-2">
                        <div className="flex justify-between items-center ml-1">
                           <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-neutral-500">Statement of Interest</label>
                           <span className="text-[10px] font-bold text-neutral-400">{formData.message.length} / 500</span>
                        </div>
                        <textarea
                          id="message"
                          name="message"
                          rows={5}
                          maxLength={500}
                          value={formData.message}
                          onChange={handleChange}
                          onBlur={() => validateField("message", formData.message)}
                          className={cn(
                            "w-full px-5 py-3 rounded-xl border bg-white focus:ring-4 outline-none transition-all text-base resize-none",
                            errors.message ? "border-red-300 focus:ring-red-50" : "border-neutral-200 focus:border-primary-600 focus:ring-primary-50"
                          )}
                          placeholder="Please briefly describe your learning goals..."
                        ></textarea>
                        {errors.message && <p className="text-red-500 text-[10px] font-bold ml-1 flex items-center gap-1 mt-1"><AlertCircle size={10} /> {errors.message}</p>}
                     </div>

                     <Button
                       type="submit"
                       disabled={isSubmitting}
                       className="w-full py-4 text-lg font-bold"
                     >
                       {isSubmitting ? (
                         <>
                           <Loader2 className="animate-spin mr-2" size={24} /> Validating Credentials...
                         </>
                       ) : (
                         "Submit Inquiry"
                       )}
                     </Button>
                   </motion.form>
                 )}
               </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

// Simple ChevronRight for the map link
const ChevronRight = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m9 18 6-6-6-6"/>
  </svg>
);

export default Contact;
