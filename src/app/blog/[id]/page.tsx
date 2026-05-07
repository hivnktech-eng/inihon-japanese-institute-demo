import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Calendar, User, Tag, Share2, ArrowLeft, Send, Users, Camera } from "lucide-react";
import Container from "../../../components/ui/Container";
import { instituteData } from "../../../data/data";
import Button from "../../../components/ui/Button";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = instituteData.blogPosts.find((p) => p.id === id);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = instituteData.blogPosts.find((p) => p.id === id);

  if (!post) {
    notFound();
  }

  const relatedPosts = instituteData.blogPosts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <Container>
        <Link 
          href="/blog" 
          className="inline-flex items-center gap-2 text-primary-600 font-bold mb-12 hover:gap-4 transition-all group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Insights
        </Link>

        <article className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-16 text-left border-b border-neutral-100 pb-12">
            <div className="inline-block px-3 py-1 bg-primary-50 text-primary-900 rounded-lg text-[10px] font-bold mb-6 uppercase tracking-[0.2em] border border-primary-100">
              {post.category}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-primary-900 mb-8 leading-[1.1] font-display tracking-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-10 gap-y-4 text-neutral-400 text-xs font-bold uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-primary-400" />
                <span>{new Date(post.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-2">
                <User size={16} className="text-primary-400" />
                <span>Written by {post.author}</span>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl mb-20 border-8 border-neutral-50">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Content Area */}
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8">
              <div className="prose prose-lg lg:prose-xl prose-neutral max-w-none prose-headings:font-display prose-headings:text-primary-900 prose-p:text-neutral-600 prose-p:leading-relaxed prose-strong:text-primary-900 prose-blockquote:border-l-primary-600 prose-blockquote:bg-primary-50 prose-blockquote:py-2 prose-blockquote:rounded-r-xl">
                 {/* Styled Drop Cap Effect (Simulated in First Paragraph) */}
                 <div 
                   className="blog-content"
                   dangerouslySetInnerHTML={{ __html: post.content }}
                 />
              </div>
              
              <div className="mt-16 pt-8 border-t border-neutral-100 flex flex-wrap gap-3">
                {post.tags.map((tag) => (
                  <div key={tag} className="flex items-center gap-1.5 px-3 py-1 bg-neutral-100 text-neutral-500 rounded-lg text-[10px] font-bold uppercase tracking-widest border border-neutral-200">
                    <Tag size={12} /> {tag}
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-32 space-y-12">
                <div className="bg-neutral-50 p-8 rounded-2xl border border-neutral-200">
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 mb-6">Distribute Analysis</h4>
                  <div className="flex gap-3">
                    <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-neutral-200 text-neutral-400 hover:bg-primary-600 hover:text-white transition-all shadow-sm">
                      <Send size={18} />
                    </button>
                    <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-neutral-200 text-neutral-400 hover:bg-primary-600 hover:text-white transition-all shadow-sm">
                      <Users size={18} />
                    </button>
                    <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-neutral-200 text-neutral-400 hover:bg-primary-600 hover:text-white transition-all shadow-sm">
                      <Share2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="bg-primary-900 text-white p-10 rounded-2xl overflow-hidden relative">
                  <div className="relative z-10">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary-400 block mb-4">Admissions open</span>
                    <h4 className="text-2xl font-bold mb-6 font-display leading-tight">Master Japanese with Precision</h4>
                    <p className="text-white/60 text-sm mb-8 leading-relaxed">
                      Join our Summer 2026 cohort and experience an academic environment designed for high-performance learning.
                    </p>
                    <Button variant="accent" size="md" className="w-full" onClick={() => window.location.href = "/#contact"}>
                      Begin Assessment
                    </Button>
                  </div>
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl -z-0" />
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                     <span className="text-6xl font-black font-display">日</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div className="mt-32 pt-16 border-t border-neutral-100">
              <div className="flex justify-between items-end mb-12">
                 <div>
                   <h3 className="text-3xl font-bold text-primary-900 font-display">Related Analysis</h3>
                   <p className="text-neutral-500 mt-2">More perspectives from our faculty members.</p>
                 </div>
                 <Link href="/blog" className="text-sm font-bold text-primary-600 hover:text-primary-900 transition-colors hidden md:block">
                   Explore Full Archive →
                 </Link>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {relatedPosts.map((rPost) => (
                  <Link key={rPost.id} href={`/blog/${rPost.id}`} className="group flex flex-col">
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-6 shadow-sm border border-neutral-100 bg-neutral-50">
                      <Image
                        src={rPost.image}
                        alt={rPost.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <h4 className="font-bold text-primary-900 group-hover:text-primary-600 transition-colors line-clamp-2 leading-tight">
                      {rPost.title}
                    </h4>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mt-3">{rPost.category}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </Container>
    </div>
  );
}
