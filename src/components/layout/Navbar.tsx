"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../utils/cn";
import { instituteData } from "../../data/data";
import Container from "../ui/Container";
import Button from "../ui/Button";

import { useActiveSection } from "../../hooks/useActiveSection";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  
  const sectionIds = instituteData.navigation
    .filter(item => item.href.startsWith("/#"))
    .map(item => item.href.replace("/#", ""));
  
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = instituteData.navigation;

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm py-3 border-neutral-200"
          : "bg-white py-5 border-transparent"
      )}
    >
      <Container className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="bg-primary-900 w-10 h-10 flex items-center justify-center rounded-lg transition-transform group-hover:rotate-6">
            <span className="font-display font-black text-white text-xl">日</span>
          </div>
          <span className="font-display font-bold text-2xl tracking-tight text-primary-900">
            iNihon
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => {
            const isSection = item.href.startsWith("/#");
            const sectionId = item.href.replace("/#", "");
            const isActive = isSection 
              ? activeSection === sectionId 
              : pathname === item.href;

            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-all relative py-1",
                  isActive 
                    ? "text-primary-900 font-semibold" 
                    : "text-neutral-600 hover:text-primary-900"
                )}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
          <Button size="sm" onClick={() => window.location.href = "#contact"}>
            Enroll Now
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-primary-900 p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-neutral-200 shadow-xl overflow-hidden"
          >
            <Container className="py-8 flex flex-col gap-2">
              {navItems.map((item, i) => {
                const isSection = item.href.startsWith("/#");
                const sectionId = item.href.replace("/#", "");
                const isActive = isSection 
                  ? activeSection === sectionId 
                  : pathname === item.href;

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "text-lg font-semibold py-3 flex items-center transition-colors",
                        isActive 
                          ? "text-primary-900 border-l-4 border-primary-600 pl-4" 
                          : "text-neutral-600 pl-4"
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.length * 0.05 }}
                className="mt-6 px-4"
              >
                <Button className="w-full py-4" onClick={() => { setIsOpen(false); window.location.href = "#contact"; }}>
                  Enroll Now
                </Button>
              </motion.div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
