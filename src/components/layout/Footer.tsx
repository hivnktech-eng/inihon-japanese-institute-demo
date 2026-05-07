"use client";

import React from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ChevronRight,
} from "lucide-react";
import { instituteData } from "../../data/data";
import Container from "../ui/Container";

const Footer = () => {
  const { footerLinks, socialLinks, contact, name } = instituteData;

  const socialLabels: Record<string, string> = {
    facebook: "FB",
    twitter: "TW",
    instagram: "IG",
    linkedin: "LI",
    youtube: "YT",
  };

  return (
    <footer className="bg-primary-950 text-white pt-20 pb-10">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="flex items-center gap-3 group w-fit">
              <div className="bg-white w-10 h-10 flex items-center justify-center rounded-lg">
                <span className="font-display font-black text-primary-950 text-xl">日</span>
              </div>
              <span className="font-display font-bold text-2xl tracking-tight">iNihon</span>
            </Link>
            <p className="text-neutral-400 leading-relaxed max-w-sm">
              Empowering global citizens through Japanese language and culture since 2011. A premium gateway to your academic and professional success in Japan.
            </p>
            <div className="flex gap-3">
              {Object.entries(socialLinks).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 hover:bg-primary-600 hover:border-primary-600 transition-all text-xs font-bold"
                >
                  {socialLabels[platform] || platform.slice(0, 2).toUpperCase()}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-6">Explore</h4>
            <ul className="space-y-4">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-neutral-300 hover:text-white transition-colors text-sm flex items-center gap-2 group"
                  >
                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-6">Programs</h4>
            <ul className="space-y-4">
              {footerLinks.courses.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-neutral-300 hover:text-white transition-colors text-sm flex items-center gap-2 group"
                  >
                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-4 space-y-8">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-6">Contact</h4>
              <ul className="space-y-4">
                <li className="flex gap-3 text-neutral-300 text-sm">
                  <MapPin className="text-primary-400 shrink-0" size={18} />
                  <span>{contact.address}</span>
                </li>
                <li className="flex gap-3 text-neutral-300 text-sm">
                  <Mail className="text-primary-400 shrink-0" size={18} />
                  <span>{contact.email}</span>
                </li>
              </ul>
            </div>
            
            <div className="pt-4">
              <h5 className="text-sm font-bold mb-4">Subscribe to our newsletter</h5>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="email@example.com"
                  className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 w-full text-sm focus:outline-none focus:border-primary-500 transition-colors"
                  aria-label="Email address for newsletter"
                />
                <button 
                  className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-500 transition-colors text-sm font-bold"
                  type="submit"
                >
                  Join
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-neutral-500 text-xs">
            <p>&copy; {new Date().getFullYear()} {name}. Tokyo, Japan. All rights reserved.</p>
          </div>
          
          <div className="flex items-center gap-8">
             <div className="flex gap-6 text-xs text-neutral-500">
               <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
               <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
               <Link href="/visa" className="hover:text-white transition-colors">Visa</Link>
             </div>
             
             <div className="flex items-center gap-2 text-xs text-neutral-400 border border-white/10 rounded-full px-3 py-1 bg-white/5">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                <span>Language: EN</span>
             </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
