"use client";

import React from "react";
import Link from "next/link";
import {
  Globe,
  Mail,
  Phone,
  MapPin,
  Share2,
  Send,
  Camera,
  Users,
  Play,
} from "lucide-react";
import { instituteData } from "../../data/data";
import Container from "../ui/Container";

const Footer = () => {
  const { footerLinks, socialLinks, contact, name } = instituteData;

  const socialIcons = {
    facebook: Share2,
    twitter: Send,
    instagram: Camera,
    linkedin: Users,
    youtube: Play,
  };

  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="bg-white p-2 rounded-lg">
                <Globe className="text-primary w-6 h-6" />
              </div>
              <span className="font-bold text-2xl tracking-tight">iNihon</span>
            </Link>
            <p className="text-gray-300 leading-relaxed">
              Empowering global citizens through Japanese language and culture
              since 2011. Your gateway to success in Japan.
            </p>
            <div className="flex gap-4">
              {Object.entries(socialLinks).map(([platform, url]) => {
                const Icon = socialIcons[platform as keyof typeof socialIcons];
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white/10 rounded-full hover:bg-secondary transition-colors"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-lg font-bold mb-6">Our Courses</h4>
            <ul className="space-y-4">
              {footerLinks.courses.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-gray-300">
                <MapPin className="text-secondary shrink-0" size={20} />
                <span>{contact.address}</span>
              </li>
              <li className="flex gap-3 text-gray-300">
                <Phone className="text-secondary shrink-0" size={20} />
                <span>{contact.phone}</span>
              </li>
              <li className="flex gap-3 text-gray-300">
                <Mail className="text-secondary shrink-0" size={20} />
                <span>{contact.email}</span>
              </li>
            </ul>
            <div className="mt-8">
              <h5 className="font-semibold mb-4">Newsletter</h5>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Your email"
                  className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-secondary transition-colors"
                />
                <button className="bg-secondary text-white px-4 py-2 rounded-lg hover:bg-secondary/90 transition-colors">
                  Join
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-gray-400 text-sm">
          <p>
            &copy; {new Date().getFullYear()} {name}. All rights reserved.
            Designed for excellence.
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
