"use client";

import React from "react";
import Image from "next/image";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import { instituteData } from "../data/data";

const Team = () => {
  const { team } = instituteData;

  const socialLabels: Record<string, string> = {
    twitter: "TW",
    linkedin: "LI",
    instagram: "IG",
  };

  return (
    <section id="team" className="py-20 lg:py-28 bg-neutral-50">
      <Container>
        <SectionHeading
          title="Meet Our Academic Leadership"
          subtitle="Our instructors are not just native speakers—they are certified pedagogical experts dedicated to your linguistic success."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {team.map((member) => (
            <div
              key={member.id}
              className="group"
            >
              <div className="relative h-64 rounded-2xl overflow-hidden mb-6 shadow-md bg-neutral-200">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-primary-900/10 group-hover:bg-transparent transition-colors duration-300" />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                   <h4 className="text-xl font-bold text-primary-900 font-display">{member.name}</h4>
                   <div className="flex gap-2">
                     {Object.entries(member.socials).map(([platform, url]) => (
                       <a
                         key={platform}
                         href={url}
                         className="text-[10px] font-black text-neutral-400 hover:text-primary-600 transition-colors"
                         aria-label={`${member.name}'s ${platform}`}
                       >
                         {socialLabels[platform] || platform.slice(0, 2).toUpperCase()}
                       </a>
                     ))}
                   </div>
                </div>
                
                <p className="text-primary-600 font-bold text-[10px] uppercase tracking-widest">{member.role}</p>
                <p className="text-neutral-500 text-xs leading-relaxed line-clamp-3">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 pt-12 border-t border-neutral-200 flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-900 flex items-center justify-center text-white font-black text-lg">日</div>
              <p className="text-sm text-neutral-500 max-w-sm">
                Interested in joining our academic board? We are always looking for passionate native instructors.
              </p>
           </div>
           <button 
            onClick={() => window.location.href = "#contact"}
            className="text-sm font-bold text-primary-900 hover:text-primary-600 transition-all flex items-center gap-2 group"
          >
             View Open Faculty Positions <span className="group-hover:translate-x-1 transition-transform">→</span>
           </button>
        </div>
      </Container>
    </section>
  );
};

export default Team;
