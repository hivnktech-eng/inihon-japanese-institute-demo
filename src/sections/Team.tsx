"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Send, Users, Camera } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import { instituteData } from "../data/data";

const Team = () => {
  const { team } = instituteData;

  const socialIcons = {
    twitter: Send,
    linkedin: Users,
    instagram: Camera,
  };

  return (
    <section id="team" className="py-24 bg-gray-50">
      <Container>
        <SectionHeading
          title="Meet Our Expert Senseis"
          subtitle="Learn from the best. Our instructors are passionate about Japanese language and culture."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {team.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative group"
            >
              <div className="relative h-96 rounded-[3rem] overflow-hidden mb-6 shadow-xl">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                
                <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-300 z-20">
                  {Object.entries(member.socials).map(([platform, url]) => {
                    const Icon = socialIcons[platform as keyof typeof socialIcons];
                    return (
                      <a
                        key={platform}
                        href={url}
                        className="p-3 bg-white rounded-full text-primary hover:bg-secondary hover:text-white transition-colors shadow-lg"
                      >
                        <Icon size={20} />
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="text-center">
                <h4 className="text-2xl font-bold text-primary mb-1 font-outfit">{member.name}</h4>
                <p className="text-secondary font-semibold text-sm mb-4 uppercase tracking-widest">{member.role}</p>
                <p className="text-gray-600 text-sm max-w-xs mx-auto leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Team;
