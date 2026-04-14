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
    <section className={`relative pt-32 pb-20 lg:pt-48 lg:pb-40 overflow-hidden bg-white dark:bg-[#0a1a1a] ${className || ''}`}>
      {/* Dot pattern */}
      {/* Floating Decorative Elements (Student Vibes) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [5, 15, 5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-[10%] w-16 h-16 md:w-24 md:h-24 opacity-20 md:opacity-40"
        >
          <div className="w-full h-full bg-vibe-amber rounded-3xl rotate-12 flex items-center justify-center shadow-lg border-4 border-white dark:border-slate-800">
            <Sparkles className="w-1/2 h-1/2 text-amber-700 dark:text-amber-300" />
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 20, 0], rotate: [-5, -15, -5] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-[8%] w-20 h-20 md:w-32 md:h-32 opacity-20 md:opacity-40"
        >
          <div className="w-full h-full bg-vibe-pink rounded-[2.5rem] -rotate-6 flex items-center justify-center shadow-lg border-4 border-white dark:border-slate-800">
            <BookOpen className="w-1/2 h-1/2 text-pink-700 dark:text-pink-300" />
          </div>
        </motion.div>

        <motion.div
           animate={{ scale: [1, 1.1, 1], x: [0, 10, 0] }}
           transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
           className="absolute top-1/3 right-[12%] hidden lg:block"
        >
          <div className="bg-vibe-sky/20 backdrop-blur-sm px-4 py-2 rounded-2xl border-2 border-vibe-sky/40 rotate-12 shadow-sm">
             <span className="text-vibe-sky font-black text-sm uppercase tracking-tighter">Community First 🚀</span>
          </div>
        </motion.div>

        <motion.div
           animate={{ rotate: [-10, 10, -10] }}
           transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
           className="absolute bottom-1/3 left-[15%] hidden lg:block"
        >
          <div className="bg-vibe-lime/20 backdrop-blur-sm px-4 py-2 rounded-2xl border-2 border-vibe-lime/40 -rotate-12 shadow-sm">
             <span className="text-vibe-lime font-black text-sm uppercase tracking-tighter">Ask Anything! 💡</span>
          </div>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
        
        {/* Pill badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2 bg-vibe-amber/10 dark:bg-vibe-amber/20 border-2 border-vibe-amber/30 text-amber-800 dark:text-amber-300 px-6 py-2 rounded-full text-sm font-black shadow-sm"
        >
          <Sparkles className="w-4 h-4 fill-vibe-amber" strokeWidth={3} />
          THE ULTIMATE STUDENT HUB
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-4xl"
        >
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 dark:text-white mb-8 leading-[0.95]">
            <span className="inline-block hover:scale-105 transition-transform cursor-default">Don't</span>{' '}
            <span className="text-vibe-pink relative">
               Just
               <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 10" preserveAspectRatio="none">
                 <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="4" />
               </svg>
            </span>{' '}
            <span className="inline-block hover:-rotate-1 transition-transform cursor-default text-primary">Wonder.</span>
            <br />
            <span className="bg-vibe-amber text-slate-900 px-4 py-1 -rotate-2 inline-block rounded-2xl shadow-lg mt-4">
              Get Answers.
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-12 max-w-2xl mx-auto leading-tight font-bold">
            A messy, fun, and fast community for curious minds. 
            No logins required to explore the wisdom of the troops! ✨
          </p>

          {/* Search Bar - More Pop! */}
          <motion.div
            className="w-full max-w-2xl mx-auto mb-12"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-vibe-pink via-vibe-amber to-vibe-sky rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
              <div className="relative flex items-center bg-white dark:bg-slate-900/90 rounded-3xl border-4 border-[#116466]/20 dark:border-primary/30 p-2 shadow-2xl">
                <Search className="absolute left-6 w-6 h-6 text-slate-400 dark:text-slate-500" strokeWidth={3} />
                <input
                  type="text"
                  placeholder="Ask the monkeys anything..."
                  className="w-full pl-14 pr-4 py-4 bg-transparent outline-none text-slate-950 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-lg font-bold rounded-2xl md:min-w-[400px]"
                />
                <Button className="rounded-2xl px-8 py-3 h-14 bg-primary hover:bg-primary/90 text-white text-lg font-black transition-all shrink-0 shadow-lg hover:translate-y-[-2px] hover:shadow-primary/40 active:translate-y-0">
                  Search
                </Button>
              </div>
            </div>
          </motion.div>

          {/* CTA row - Playful Tags */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
             <span className="text-sm font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest mr-2">Quick Access:</span>
            <button
              onClick={() => handleScroll('questions')}
              className="px-6 py-2.5 rounded-2xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-black border-4 border-vibe-amber shadow-[4px_4px_0px_#f59e0b] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#f59e0b] transition-all"
            >
              🚀 Latest Taps
            </button>
            <button
              onClick={() => handleScroll('blogs')}
              className="px-6 py-2.5 rounded-2xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-black border-4 border-vibe-pink shadow-[4px_4px_0px_#ec4899] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#ec4899] transition-all"
            >
              📚 Cool Reads
            </button>
            <button
              onClick={() => handleScroll('active-users')}
              className="px-6 py-2.5 rounded-2xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-black border-4 border-vibe-sky shadow-[4px_4px_0px_#0ea5e9] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#0ea5e9] transition-all"
            >
              🐒 Top Monkeys
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
