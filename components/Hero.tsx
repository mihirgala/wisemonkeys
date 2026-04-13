"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface HeroProps {
  className?: string;
}

export const Hero = ({ className }: HeroProps) => {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={`relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden ${className || ''}`}>
      {/* Background Gradients */}
      <div className="absolute top-0 inset-x-0 h-[500px] pointer-events-none -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-100/40 rounded-full blur-3xl opacity-50" />
        <div className="absolute top-40 left-1/4 w-[500px] h-[300px] bg-indigo-100/40 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
            The Internet of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Answers.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            A platform where knowledge is free and abundant. Exchange ideas, connect with peers, and find the answers you need.
          </p>

          {/* Search Bar container */}
          <motion.div 
            className="w-full max-w-3xl mx-auto bg-white p-2 md:p-3 rounded-full shadow-2xl shadow-indigo-100/50 flex flex-col md:flex-row items-center gap-2 border border-slate-100 mb-12"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="flex-1 flex items-center w-full px-4 h-12 md:h-14 bg-slate-50/50 rounded-full border border-slate-100/50 focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-200 transition-all">
              <Search className="w-6 h-6 text-slate-400 mr-3" />
              <input 
                type="text" 
                placeholder="Maybe your question is already answered, find out or search blog"
                className="w-full h-full bg-transparent outline-none text-slate-700 placeholder:text-slate-400 text-sm md:text-base font-medium"
              />
            </div>
            <Button className="w-full md:w-auto h-12 md:h-14 px-8 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-lg transition-all shadow-lg shadow-indigo-200" size="lg">
              Search
            </Button>
          </motion.div>

          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Button 
              variant="outline" 
              className="rounded-full px-8 h-14 border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold group flex items-center gap-2"
              onClick={() => handleScroll('questions')}
            >
              Explore Questions
              <ArrowDown className="w-4 h-4 text-slate-400 group-hover:translate-y-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              className="rounded-full px-8 h-14 border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold group flex items-center gap-2"
              onClick={() => handleScroll('blogs')}
            >
              Read Blogs
              <ArrowDown className="w-4 h-4 text-slate-400 group-hover:translate-y-1 transition-transform" />
            </Button>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};
