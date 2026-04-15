"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { DUMMY_QUESTIONS } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageCircle, Eye, ArrowRight, HelpCircle } from 'lucide-react';
import Link from 'next/link';

export interface QuestionsSectionProps {
  className?: string;
}

export const QuestionsSection = ({ className }: QuestionsSectionProps) => {
  return (
    <section id="questions" className={`py-24 bg-background overflow-hidden relative ${className || ''}`}>

      {/* Decorative background text - MORE VISIBLE */}
      <div className="absolute top-0 left-0 w-full overflow-hidden pointer-events-none opacity-[0.05] select-none">
        <h2 className="text-[12rem] md:text-[16rem] font-black whitespace-nowrap -ml-16 -mt-16 leading-none text-vibe-amber">CURIOSITY</h2>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Heading */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-vibe-amber/10 rounded-full border border-vibe-amber/30 mb-6 mx-auto md:mx-0">
              <HelpCircle className="w-3 h-3 text-vibe-amber" strokeWidth={3} />
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-vibe-amber">Trending Feed</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white leading-[0.95] tracking-tighter">
              The Latest <br />
              <span className="text-vibe-amber italic">Brain Dumps.</span>
            </h2>
          </motion.div>

          <Link
            href="/questions"
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-black rounded-2xl border-2 border-slate-100 dark:border-slate-800 hover:border-vibe-amber shadow-[6px_6px_0px_rgba(245,158,11,0.1)] hover:shadow-vibe-amber/20 hover:-translate-y-1 transition-all group w-fit text-sm"
          >
            Ask the Monkeys
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Question grid - More colourful */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DUMMY_QUESTIONS.map((question, index) => (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Link href={`/questions/${question.slug}`} className="block h-full group">
                <article className="relative h-full flex flex-col bg-white dark:bg-slate-900 border-2 border-slate-50 dark:border-slate-800 rounded-[2rem] p-6 transition-all duration-300 hover:border-vibe-amber/40 hover:shadow-2xl hover:shadow-vibe-amber/10 hover:-translate-y-1.5">

                  {/* Category Badge */}
                  <div className="mb-8 flex items-center justify-between">
                    <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border-2 ${index % 2 === 0 ? 'bg-vibe-sky/10 text-vibe-sky border-vibe-sky/20' : 'bg-vibe-pink/10 text-vibe-pink border-vibe-pink/20'}`}>
                      {index % 2 === 0 ? 'Academic' : 'Lifestyle'}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-vibe-amber/10 flex items-center justify-center text-vibe-amber group-hover:bg-vibe-amber group-hover:text-white transition-all shadow-lg shadow-vibe-amber/5">
                      <MessageCircle className="w-4.5 h-4.5" strokeWidth={2.5} />
                    </div>
                  </div>

                  {/* Question text */}
                  <h3 className="font-black text-slate-900 dark:text-white text-xl leading-tight mb-8 group-hover:text-vibe-amber transition-colors line-clamp-3">
                    {question.title}
                  </h3>

                  {/* Stats & Metadata */}
                  <div className="mt-auto space-y-6">
                    <div className="flex items-center gap-6">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Views</span>
                        <span className="text-lg font-black text-slate-800 dark:text-slate-200">{question.views}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Answers</span>
                        <span className="text-lg font-black text-slate-800 dark:text-slate-200">{question.answers}</span>
                      </div>
                    </div>

                    {/* Author row */}
                    <div className="flex items-center gap-3.5 pt-6 border-t-2 border-dashed border-slate-50 dark:border-slate-800">
                      <Avatar className="h-10 w-10 border-2 border-white dark:border-slate-800 shadow-xl group-hover:scale-110 transition-transform">
                        <AvatarImage src={question.author.avatarUrl} alt={question.author.name} />
                        <AvatarFallback className="bg-vibe-amber/10 text-vibe-amber font-black text-xs">
                          {question.author.name.substring(0, 1).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col min-w-0">
                        <p className="text-sm font-black text-slate-900 dark:text-white truncate">{question.author.name}</p>
                        <p className="text-[10px] font-bold text-slate-500 truncate">@{question.author.handle}</p>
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
