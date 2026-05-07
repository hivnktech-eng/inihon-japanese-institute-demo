import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, User, ArrowRight } from "lucide-react";
import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";
import { instituteData } from "../../data/data";

export const metadata = {
  title: "Blog & News",
  description: "Latest news, tips, and insights on learning Japanese from the iNihon team.",
};

const BlogPage = () => {
  const { blogPosts } = instituteData;

  return (
    <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
      <Container>
        <SectionHeading
          title="Insights & News"
          subtitle="Explore our latest articles on Japanese language, culture, and career tips."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.id}`}
              className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col"
            >
              <div className="relative h-60 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-secondary text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider z-10">
                  {post.category}
                </div>
              </div>

              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User size={14} />
                    <span>{post.author}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-primary mb-4 group-hover:text-secondary transition-colors font-outfit">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-6 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="mt-auto flex items-center text-secondary font-bold gap-2 group-hover:gap-4 transition-all">
                  Read Article <ArrowRight size={18} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default BlogPage;
