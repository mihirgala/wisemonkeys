"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Search, Sparkles, BookOpen, HelpCircle } from 'lucide-react';
import { DotPattern } from '@/components/ui/dot-pattern';
import { Button } from '@/components/ui/button';

export interface HeroProps {
  className?: string;
}

export const Hero = ({ className }: HeroProps) => {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={`relative pt-24 pb-16 lg:pt-36 lg:pb-28 overflow-hidden bg-white dark:bg-[#0a1a1a] ${className || ''}`}>
      
      {/* Background Blobs - MORE COLOURFUL */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-vibe-sky/6 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] bg-vibe-pink/5 rounded-full blur-[100px] pointer-events-none" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-vibe-amber/3 rounded-full blur-[80px] pointer-events-none" style={{ animationDelay: '4s' }} />

      {/* Floating Decorative Elements (More Vibrant) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <motion.div
          animate={{ 
            y: [0, -15, 0],
            rotate: [1, 5, 1]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-[5%] w-20 h-20 md:w-24 md:h-24"
        >
          <div className="w-full h-full bg-gradient-to-br from-vibe-amber/20 to-vibe-amber/5 backdrop-blur-md rounded-[1.5rem] flex items-center justify-center border-2 border-vibe-amber/40 shadow-xl shadow-vibe-amber/5">
            <Sparkles className="w-1/2 h-1/2 text-vibe-amber drop-shadow-lg" />
          </div>
        </motion.div>

        <motion.div
          animate={{ 
            y: [0, 15, 0],
            rotate: [-1, -5, -1]
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-[5%] w-20 h-20 md:w-28 md:h-28"
        >
          <div className="w-full h-full bg-gradient-to-br from-vibe-pink/20 to-vibe-pink/5 backdrop-blur-md rounded-[2rem] flex items-center justify-center border-2 border-vibe-pink/40 shadow-xl shadow-vibe-pink/5">
            <BookOpen className="w-1/2 h-1/2 text-vibe-pink drop-shadow-lg" />
          </div>
        </motion.div>

        <motion.div 
           animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
           transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
           className="absolute top-1/3 right-[10%] hidden lg:block"
        >
          <div className="bg-vibe-sky/10 backdrop-blur-md px-4 py-2 rounded-xl border-2 border-vibe-sky/30 shadow-lg shadow-vibe-sky/5">
             <span className="text-vibe-sky font-black text-[9px] uppercase tracking-[0.2em]">Community Hub 🚀</span>
          </div>
        </motion.div>

        <motion.div 
           animate={{ x: [0, -10, 0], y: [0, 10, 0] }}
           transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
           className="absolute bottom-1/3 left-[10%] hidden lg:block"
        >
          <div className="bg-vibe-lime/10 backdrop-blur-md px-4 py-2 rounded-xl border-2 border-vibe-lime/30 shadow-lg shadow-vibe-lime/5">
             <span className="text-vibe-lime font-black text-[9px] uppercase tracking-[0.2em]">Ask Anything 💡</span>
          </div>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
        
        {/* Pill badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
          className="mb-6 inline-flex items-center gap-3 bg-white dark:bg-slate-900 border-2 border-vibe-amber/30 text-vibe-amber px-5 py-2 rounded-full text-[9px] font-black shadow-lg shadow-vibe-amber/10"
        >
          <Sparkles className="w-4 h-4 text-vibe-amber animate-pulse" strokeWidth={3} />
          <span className="tracking-[0.2em] uppercase">The Ultimate Student Resource</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-slate-900 dark:text-white mb-6 leading-[0.95]">
            Don't Just{' '}
            <span className="text-vibe-sky italic relative inline-block">
               Wonder.
               <span className="absolute bottom-1.5 left-0 w-full h-3 bg-vibe-sky/20 -z-10 rounded-full" />
            </span>
            <br />
            <span className="text-primary">Get Real Answers.</span>
          </h1>

          <p className="text-base md:text-xl text-slate-500 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-tight font-bold">
            A dynamic community for curious minds to share knowledge, explore insights, and grow together. ✨
          </p>

          {/* Search Bar - Colorful & Vibrant */}
          <motion.div
            className="w-full max-w-2xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/40 to-vibe-sky/30 rounded-[2rem] blur opacity-20 group-hover:opacity-40 transition duration-500" />
              <div className="relative flex items-center bg-white dark:bg-slate-900 rounded-[1.75rem] border-2 border-slate-100 dark:border-slate-800 p-2 shadow-2xl">
                <Search className="absolute left-6 w-5 h-5 text-vibe-sky" strokeWidth={3} />
                <input
                  type="text"
                  placeholder="What's on your mind today?"
                  className="w-full pl-14 pr-4 py-4 bg-transparent outline-none text-slate-900 dark:text-white placeholder:text-slate-400 text-lg font-bold"
                />
                <Button className="rounded-[1.25rem] px-8 py-4 h-14 bg-gradient-to-br from-primary to-vibe-sky hover:scale-105 text-white text-base font-black transition-all shadow-xl shadow-primary/30 active:scale-95">
                  Explore
                </Button>
              </div>
            </div>
          </motion.div>

          {/* CTA row - More colourful */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
             <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em] mr-1">Jump to:</span>
            <button
              onClick={() => handleScroll('questions')}
              className="px-6 py-3 rounded-[1.25rem] bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-black border-2 border-slate-100 dark:border-slate-800 hover:border-vibe-amber hover:shadow-xl hover:shadow-vibe-amber/10 hover:-translate-y-1 transition-all flex items-center gap-2.5 group text-sm"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-vibe-amber opacity-70" />
              Recent Questions
            </button>
            <button
              onClick={() => handleScroll('blogs')}
              className="px-6 py-3 rounded-[1.25rem] bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-black border-2 border-slate-100 dark:border-slate-800 hover:border-vibe-pink hover:shadow-xl hover:shadow-vibe-pink/10 hover:-translate-y-1 transition-all flex items-center gap-2.5 group text-sm"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-vibe-pink opacity-70" />
              Insightful Blogs
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
