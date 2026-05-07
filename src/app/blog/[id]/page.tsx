import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Calendar, User, Tag, Share2, ArrowLeft, Share, Send, Users } from "lucide-react";
import Container from "../../../components/ui/Container";
import { instituteData } from "../../../data/data";
import Button from "../../../components/ui/Button";

// In Next.js 15+ App Router, params is a Promise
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
          className="inline-flex items-center gap-2 text-secondary font-bold mb-8 hover:gap-4 transition-all"
        >
          <ArrowLeft size={20} /> Back to Blog
        </Link>

        <article className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="inline-block px-4 py-1.5 bg-secondary/10 text-secondary rounded-full text-sm font-bold mb-6 uppercase tracking-wider">
              {post.category}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-primary mb-8 leading-tight font-outfit">
              {post.title}
            </h1>
            <div className="flex items-center justify-center gap-8 text-gray-500 text-sm">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-secondary" />
                <span>{new Date(post.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <User size={18} className="text-secondary" />
                <span>{post.author}</span>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-2xl mb-16">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Content */}
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8">
              <div 
                className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-6"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
              
              <div className="mt-12 pt-8 border-t border-gray-100 flex flex-wrap gap-4">
                {post.tags.map((tag) => (
                  <div key={tag} className="flex items-center gap-1.5 px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                    <Tag size={14} /> {tag}
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar / Sharing */}
            <div className="lg:col-span-4">
              <div className="sticky top-32 space-y-8">
                <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
                  <h4 className="text-lg font-bold text-primary mb-6 flex items-center gap-2">
                    <Share2 size={20} className="text-secondary" /> Share this post
                  </h4>
                  <div className="flex gap-4">
                    <button className="p-3 bg-white rounded-full text-[#1877F2] hover:bg-[#1877F2] hover:text-white transition-all shadow-md">
                      <Share size={20} />
                    </button>
                    <button className="p-3 bg-white rounded-full text-[#1DA1F2] hover:bg-[#1DA1F2] hover:text-white transition-all shadow-md">
                      <Send size={20} />
                    </button>
                    <button className="p-3 bg-white rounded-full text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white transition-all shadow-md">
                      <Users size={20} />
                    </button>
                  </div>
                </div>

                <div className="bg-primary text-white p-8 rounded-3xl overflow-hidden relative">
                  <div className="relative z-10">
                    <h4 className="text-xl font-bold mb-4">Start Your Journey</h4>
                    <p className="text-white/70 text-sm mb-6">
                      Join iNihon today and master Japanese with expert guidance.
                    </p>
                    <Button variant="secondary" size="sm" className="w-full">
                      Learn More
                    </Button>
                  </div>
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
                </div>
              </div>
            </div>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="mt-24 pt-16 border-t border-gray-100">
              <h3 className="text-3xl font-bold text-primary mb-12 font-outfit">Related Articles</h3>
              <div className="grid md:grid-cols-3 gap-8">
                {relatedPosts.map((rPost) => (
                  <Link key={rPost.id} href={`/blog/${rPost.id}`} className="group">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 shadow-md">
                      <Image
                        src={rPost.image}
                        alt={rPost.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <h4 className="font-bold text-primary group-hover:text-secondary transition-colors line-clamp-2">
                      {rPost.title}
                    </h4>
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
