"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { DUMMY_BLOGS } from '@/lib/data';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Eye, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export interface BlogsSectionProps {
  className?: string;
}

export const BlogsSection = ({ className }: BlogsSectionProps) => {
  return (
    <section id="blogs" className={`py-20 bg-white ${className || ''}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center md:text-left">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-slate-900 inline-block relative"
          >
            Latest Blogs
            <span className="absolute -bottom-2 left-0 w-1/2 md:w-full h-1 bg-pink-500 rounded-full"></span>
          </motion.h2>
        </div>

        <div className="flex flex-col gap-6">
          {DUMMY_BLOGS.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Link href={`/blogs/${blog.slug}`}>
                <Card className="hover:shadow-lg transition-all duration-300 border border-slate-100 shadow-sm bg-white group cursor-pointer overflow-hidden p-6 relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform origin-top-right duration-500"></div>
                  
                  <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-3 group-hover:text-indigo-600 transition-colors">
                        {blog.title}
                      </h3>
                      
                      <div className="flex items-center gap-4 text-sm text-slate-500">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={blog.author.avatarUrl} alt={blog.author.name} />
                            <AvatarFallback className="bg-slate-200 text-slate-600 text-[10px]">
                              {blog.author.name.substring(0, 2).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium text-slate-700">{blog.author.name}</span>
                        </div>
                        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                        <div className="flex items-center gap-1.5">
                          <Eye className="w-4 h-4 text-slate-400" />
                          <span>{blog.views.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="hidden md:flex flex-shrink-0 items-center justify-center w-12 h-12 rounded-full bg-slate-50 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 flex justify-center">
           <Link href="/blogs" className="text-indigo-600 font-semibold hover:text-indigo-700 flex items-center gap-2 group">
             View all blogs
             <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
           </Link>
        </div>
      </div>
    </section>
  );
};
