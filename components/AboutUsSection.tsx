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

      {/* Decorative blobs */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-vibe-pink/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-vibe-amber/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-vibe-sky/10 rounded-2xl border-2 border-vibe-sky/20 mb-6 rotate-[-2deg]">
              <Sparkles className="w-4 h-4 text-vibe-sky" />
              <span className="text-xs font-black uppercase tracking-widest text-vibe-sky">The Vibe</span>
            </div>

            <h2 className="text-5xl md:text-7xl font-black leading-[0.9] mb-8 text-slate-900 dark:text-white">
              An <span className="text-vibe-amber underline decoration-8 decoration-vibe-amber/30">Internet</span> <br />
              of answers.
            </h2>

            <div className="space-y-6 text-lg md:text-xl text-slate-600 dark:text-slate-400 font-bold leading-tight max-w-xl">
              <p className="border-l-8 border-vibe-pink pl-6 py-2 bg-vibe-pink/5 rounded-r-3xl italic text-2xl text-slate-900 dark:text-white mb-6 rotate-[1deg]">
                "Wisdom belongs to the curious."
              </p>

              <p>We're not your typical formal Q&A. We're a digital hangout where knowledge is free, fast, and for everyone.</p>
              <p>Built by students who were tired of paywalls and corporate stiffness. We believe the best answers come from people who've actually been there.</p>
            </div>

            <div className="mt-12 flex flex-wrap gap-6">
              <button className="px-8 py-4 bg-primary text-white text-lg font-black rounded-2xl shadow-[6px_6px_0px_#0d4f51] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_#0d4f51] transition-all transform active:translate-x-0 active:translate-y-0 flex items-center gap-3">
                Join the Troop
                <ArrowRight className="w-5 h-5" />
              </button>

              <button className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-lg font-black rounded-2xl border-4 border-slate-200 dark:border-slate-700 hover:border-vibe-sky transition-all">
                Our Story
              </button>
            </div>

            <div className="mt-12 flex gap-12 border-t-4 border-dashed border-slate-200 dark:border-slate-800 pt-8">
              <div className="flex flex-col">
                <span className="text-3xl font-black text-vibe-pink">Free</span>
                <span className="text-xs font-black uppercase tracking-tighter opacity-60">Forever</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black text-vibe-amber">2k+</span>
                <span className="text-xs font-black uppercase tracking-tighter opacity-60">Monkeys</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black text-vibe-sky">Fast</span>
                <span className="text-xs font-black uppercase tracking-tighter opacity-60">As Heck</span>
              </div>
            </div>
          </motion.div>

          {/* Visual Content - Scrapbook Look */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative group p-4 bg-white dark:bg-slate-800 shadow-2xl rounded-[2.5rem] border-4 border-slate-100 dark:border-slate-700 rotate-[3deg] hover:rotate-0 transition-transform duration-500">

              {/* Tape deco */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-32 h-10 bg-vibe-sky/20 border-2 border-vibe-sky/30 rotate-[-5deg] backdrop-blur-sm z-20 flex items-center justify-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-vibe-sky">Pinned</span>
              </div>

              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-12">
                <div className="relative w-full h-full transform group-hover:scale-110 transition-transform duration-700">
                  <Image
                    src={knowledge}
                    alt="Wisemonkeys Community"
                    fill
                    priority
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Floating stickers */}
              <motion.div
                animate={{ rotate: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-10 -left-10 w-32 h-32 bg-vibe-amber rounded-full border-4 border-white dark:border-slate-800 shadow-xl flex flex-col items-center justify-center text-center p-4 rotate-[-12deg]"
              >
                <Sparkles className="w-8 h-8 text-amber-800 mb-1" />
                <span className="text-[10px] font-black uppercase text-amber-900 leading-none">High Five!</span>
              </motion.div>

              <div className="absolute -top-10 -right-4 w-24 h-24 bg-vibe-pink rounded-3xl border-4 border-white dark:border-slate-800 shadow-xl flex items-center justify-center rotate-12">
                <BookOpen className="w-10 h-10 text-white" />
              </div>
            </div>

            {/* Background decorative square */}
            <div className="absolute inset-0 bg-vibe-sky/10 rounded-[3rem] -rotate-[5deg] -z-10" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

