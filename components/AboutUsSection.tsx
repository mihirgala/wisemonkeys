"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import knowledge from "@/assets/knowledge.svg"

export interface AboutUsSectionProps {
  className?: string;
}

export const AboutUsSection = ({ className }: AboutUsSectionProps) => {
  return (
    <section className={`relative py-24 overflow-hidden bg-background ${className || ''}`}>
      
      {/* Decorative blobs - MORE COLOURFUL */}
      <div className="absolute top-1/4 -left-20 w-[400px] h-[400px] bg-vibe-pink/6 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-vibe-amber/6 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-vibe-sky/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1 bg-vibe-sky/10 rounded-full border-2 border-vibe-sky/20 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-vibe-sky animate-pulse" />
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-vibe-sky">Our Vision</span>
            </div>

            <h2 className="text-5xl md:text-7xl font-black leading-[0.95] mb-8 text-slate-900 dark:text-white tracking-tighter">
              An <span className="text-vibe-pink italic relative">
                Internet
                <span className="absolute bottom-1.5 left-0 w-full h-3 bg-vibe-pink/20 -z-10 rounded-full" />
              </span> <br />
              of answers.
            </h2>

            <div className="space-y-6 text-lg text-slate-600 dark:text-slate-400 font-bold leading-tight max-w-lg">
              <p className="border-l-4 border-vibe-pink pl-6 py-3 bg-vibe-pink/[0.05] rounded-r-2xl italic text-xl text-slate-800 dark:text-slate-100 mb-8 rotate-[-1deg] shadow-lg shadow-vibe-pink/5">
                "Wisdom belongs to the curious."
              </p>

              <p>We built Wisemonkeys to be the dynamic hangout where knowledge is free, fast, and accessible to every student.</p>
              <p>Founded on the belief that the best insights come from peers who have truly been in your shoes, we've stripped away the formal paywalls of old-school education.</p>
            </div>

            <div className="mt-10 flex flex-wrap gap-5">
              <button className="px-8 py-4 bg-gradient-to-br from-primary to-vibe-sky text-white text-base font-black rounded-2xl shadow-2xl shadow-primary/30 hover:scale-105 transition-all flex items-center gap-2.5 active:scale-95 group">
                Join our Troop
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button className="px-8 py-4 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-base font-black rounded-2xl border-2 border-slate-100 dark:border-slate-800 hover:border-vibe-sky hover:shadow-xl transition-all">
                Our Story
              </button>
            </div>

            <div className="mt-16 flex gap-10 border-t-2 border-dashed border-slate-100 dark:border-slate-800 pt-10">
              <div className="flex flex-col">
                <span className="text-3xl font-black text-vibe-sky">Free</span>
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mt-1">Accessible</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black text-vibe-amber">2k+</span>
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mt-1">Contributors</span>
              </div>
            </div>
          </motion.div>

          {/* Visual Content - More Dynamic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative group p-6 bg-white dark:bg-slate-900 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] rounded-[3rem] border-2 border-slate-50 dark:border-slate-800 rotate-1 group-hover:rotate-0 transition-transform duration-700 max-w-md mx-auto">
              
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800/50 dark:to-slate-900/50 flex items-center justify-center p-10 border-2 border-slate-100 dark:border-slate-800">
                 <div className="relative w-full h-full transform group-hover:scale-105 transition-transform duration-1000">
                    <Image
                      src={knowledge}
                      alt="Wisemonkeys Community"
                      fill
                      priority
                      className="object-contain drop-shadow-2xl"
                    />
                 </div>
              </div>

              {/* Floating badges - POP COLOUR */}
              <motion.div 
                 animate={{ y: [0, -8, 0] }}
                 transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                 className="absolute -bottom-8 -left-8 w-28 h-28 bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl border-2 border-vibe-amber/20 flex flex-col items-center justify-center text-center p-4"
              >
                <div className="w-10 h-10 bg-vibe-amber/10 rounded-xl flex items-center justify-center mb-2">
                  <Sparkles className="w-5 h-5 text-vibe-amber" />
                </div>
                <span className="text-[9px] font-black uppercase text-vibe-amber tracking-[0.1em] leading-tight">Shared<br/>Wisdom</span>
              </motion.div>

              <motion.div 
                 animate={{ y: [0, 8, 0] }}
                 transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                 className="absolute -top-8 -right-4 w-24 h-24 bg-gradient-to-br from-primary to-primary/70 rounded-[1.75rem] shadow-2xl flex flex-col items-center justify-center border-4 border-white dark:border-slate-800 rotate-12"
              >
                 <BookOpen className="w-8 h-8 text-white drop-shadow-lg" />
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

