"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, User, ArrowRight } from "lucide-react";
import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";
import Button from "../../components/ui/Button";
import { instituteData } from "../../data/data";

const BlogPage = () => {
  const { blogPosts } = instituteData;
  const [visiblePosts, setVisiblePosts] = useState(6);

  const showMore = () => setVisiblePosts(prev => prev + 6);

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <Container>
        <SectionHeading
          title="Institutional Insights"
          subtitle="Critical analysis, academic updates, and cultural perspectives from the iNihon board and faculty."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogPosts.slice(0, visiblePosts).map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.id}`}
              className="group flex flex-col"
            >
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6 shadow-sm border border-neutral-100">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-lg text-[10px] font-bold text-primary-900 uppercase tracking-widest border border-neutral-200">
                  {post.category}
                </div>
              </div>

              <div className="flex-grow flex flex-col">
                <div className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-primary-400" />
                    <span>{new Date(post.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User size={14} className="text-primary-400" />
                    <span>{post.author}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-primary-900 mb-4 group-hover:text-primary-600 transition-colors font-display leading-tight">
                  {post.title}
                </h3>
                
                <p className="text-neutral-500 text-sm mb-6 line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="mt-auto flex items-center text-primary-900 text-sm font-bold gap-2 group-hover:gap-4 transition-all">
                  Read Analysis <ArrowRight size={18} className="text-primary-600" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {visiblePosts < blogPosts.length && (
          <div className="mt-20 text-center">
            <Button variant="outline" size="lg" className="px-12" onClick={showMore}>
              Load More Articles
            </Button>
          </div>
        )}
      </Container>
    </div>
  );
};

export default BlogPage;
