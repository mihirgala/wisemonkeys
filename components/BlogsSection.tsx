"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { DUMMY_BLOGS } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Eye, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export interface BlogsSectionProps {
  className?: string;
}

export const BlogsSection = ({ className }: BlogsSectionProps) => {
  return (
    <section id="blogs" className={`py-32 bg-background overflow-hidden relative ${className || ''}`}>

      {/* Decorative background shape */}
      <div className="absolute -bottom-20 -right-20 w-[600px] h-[600px] bg-vibe-pink/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Heading */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 bg-vibe-pink/20 text-vibe-pink text-xs font-black uppercase tracking-widest rounded-xl mb-4 rotate-[1.5deg]">
              📖 Deep Dives
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white leading-[0.9] tracking-tighter">
              Cool <span className="text-vibe-pink">Reads.</span> <br />
              <span className="italic">Better Minds.</span>
            </h2>
          </motion.div>

          <Link
            href="/blogs"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-black rounded-2xl border-4 border-vibe-pink shadow-[6px_6px_0px_#ec4899] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0px_#ec4899] transition-all group w-fit"
          >
            Explore Library
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 2-col grid - Zine style */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {DUMMY_BLOGS.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
            >
              <Link href={`/blogs/${blog.slug}`} className="block group">
                <article className="relative flex flex-col md:flex-row bg-white dark:bg-slate-900 rounded-[2.5rem] border-4 border-slate-100 dark:border-slate-800 p-6 transition-all duration-300 hover:border-vibe-pink hover:shadow-[12px_12px_0px_rgba(236,72,153,0.15)] group-hover:-translate-y-1">

                  {/* Image container - Polaroid style */}
                  <div className="relative w-full md:w-2/5 aspect-square md:aspect-auto overflow-hidden rounded-[1.5rem] border-4 border-slate-50 dark:border-slate-800 rotate-[-1deg] group-hover:rotate-0 transition-transform">
                    <Image
                      src={blog.thumbnailUrl}
                      alt={blog.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 20vw"
                    />
                    <div className="absolute inset-0 bg-vibe-pink/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-6 md:pt-0 md:pl-8 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="h-2 w-2 rounded-full bg-vibe-pink animate-pulse" />
                      <span className="text-[10px] font-black text-vibe-pink uppercase tracking-widest">Article</span>
                    </div>

                    <h3 className="text-2xl font-black text-slate-900 dark:text-white leading-tight mb-4 group-hover:text-vibe-pink transition-colors">
                      {blog.title}
                    </h3>

                    <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-6 font-bold">
                      {blog.snippet}
                    </p>

                    {/* Footer */}
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border-2 border-white dark:border-slate-800 shadow-sm">
                          <AvatarImage src={blog.author.avatarUrl} alt={blog.author.name} />
                          <AvatarFallback className="bg-vibe-pink/10 text-vibe-pink font-black text-xs">
                            {blog.author.name.substring(0, 1)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs font-black text-slate-700 dark:text-slate-300">{blog.author.name}</span>
                      </div>

                      <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 dark:bg-white/5 rounded-full">
                        <Eye className="w-3.5 h-3.5 text-slate-400" />
                        <span className="text-xs font-black text-slate-500">{blog.views}</span>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-black rounded-2xl border-4 border-vibe-pink shadow-[6px_6px_0px_#ec4899] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0px_#ec4899] transition-all group w-fit"
          >
            View all blogs
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};
