"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { DUMMY_BLOGS } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Eye, ArrowRight, BookOpen } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export interface BlogsSectionProps {
  className?: string;
}

export const BlogsSection = ({ className }: BlogsSectionProps) => {
  return (
    <section id="blogs" className={`py-24 bg-background overflow-hidden relative ${className || ''}`}>
      
      {/* Decorative background shape - MORE COLOURFUL */}
      <div className="absolute -bottom-20 -right-20 w-[600px] h-[600px] bg-vibe-pink/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-20 -left-20 w-[300px] h-[300px] bg-vibe-sky/4 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Heading */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1 bg-vibe-pink/10 rounded-full border-2 border-vibe-pink/20 mb-6 lowercase italic">
              <BookOpen className="w-3.5 h-3.5 text-vibe-pink animate-bounce" />
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-vibe-pink">Knowledge Bits</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white leading-[0.95] tracking-tighter">
              Featured <br />
              <span className="text-vibe-pink relative">
                Insights.
                <svg className="absolute -bottom-3 left-0 w-full text-vibe-pink/30 h-3" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 25 10, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="4" />
                </svg>
              </span>
            </h2>
          </motion.div>

          <Link
            href="/blogs"
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary/90 hover:scale-105 transition-all group w-fit active:scale-95 text-base"
          >
            Dive Deeper
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 2-col grid - High impact */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {DUMMY_BLOGS.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
            >
              <Link href={`/blogs/${blog.slug}`} className="block group">
                <article className="relative flex flex-col md:flex-row bg-white dark:bg-slate-900 rounded-[2.5rem] border-2 border-slate-50 dark:border-slate-800 p-6 transition-all duration-500 hover:border-vibe-pink/30 hover:shadow-[0_40px_80px_-20px_rgba(236,72,153,0.15)] hover:-translate-y-1.5">
                  
                  {/* Image container - Polaroid vibe */}
                  <div className="relative w-full md:w-[45%] aspect-[4/5] md:aspect-auto overflow-hidden rounded-[2rem] border-4 border-slate-50 dark:border-slate-800 transition-transform duration-700 group-hover:rotate-1 shadow-lg">
                    <Image
                      src={blog.thumbnailUrl}
                      alt={blog.title}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-6 md:pt-2 md:pl-8 flex flex-col font-bold">
                    <div className="flex items-center gap-2.5 mb-3.5">
                      <span className="bg-vibe-pink/10 text-vibe-pink text-[8px] font-black px-2.5 py-1 rounded-lg uppercase tracking-widest border border-vibe-pink/20">Article</span>
                      <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">5 min read</span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white leading-tight mb-5 group-hover:text-vibe-pink transition-colors line-clamp-2">
                      {blog.title}
                    </h3>

                    <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-6 leading-snug">
                      {blog.snippet}
                    </p>

                    {/* Footer */}
                    <div className="mt-auto flex items-center justify-between pt-6 border-t-2 border-dashed border-slate-50 dark:border-slate-800">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border-2 border-white dark:border-slate-800 shadow-xl group-hover:scale-110 transition-transform">
                          <AvatarImage src={blog.author.avatarUrl} alt={blog.author.name} />
                          <AvatarFallback className="bg-vibe-pink/10 text-vibe-pink font-black text-xs">
                            {blog.author.name.substring(0, 1)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs font-black text-slate-700 dark:text-slate-200">{blog.author.name}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 dark:bg-white/5 rounded-xl group-hover:bg-vibe-pink/10 transition-colors">
                        <Eye className="w-3.5 h-3.5 text-slate-400 group-hover:text-vibe-pink" />
                        <span className="text-[10px] font-black text-slate-500 group-hover:text-vibe-pink">{blog.views}</span>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
