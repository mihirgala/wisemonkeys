"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { DUMMY_QUESTIONS } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageCircle, Eye, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export interface QuestionsSectionProps {
  className?: string;
}

export const QuestionsSection = ({ className }: QuestionsSectionProps) => {
  return (
    <section id="questions" className={`py-32 bg-background overflow-hidden relative ${className || ''}`}>
      
      {/* Decorative background text */}
      <div className="absolute top-0 left-0 w-full overflow-hidden pointer-events-none opacity-[0.03] select-none">
        <h2 className="text-[20rem] font-black whitespace-nowrap -ml-20 -mt-20 leading-none">CURIOSITY</h2>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Heading */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 bg-vibe-amber/20 text-amber-600 dark:text-amber-400 text-xs font-black uppercase tracking-widest rounded-xl mb-4 rotate-[-1deg]">
              🔥 Trending Taps
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white leading-[0.9] tracking-tighter">
              The Latest <br />
              <span className="text-primary italic">Brain Dumps.</span>
            </h2>
          </motion.div>

          <Link
            href="/questions"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-black rounded-2xl border-4 border-vibe-amber shadow-[6px_6px_0px_#f59e0b] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0px_#f59e0b] transition-all group w-fit"
          >
            Ask the monkeys
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Question grid - Pop Sticker Redesign */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {DUMMY_QUESTIONS.map((question, index) => (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Link href={`/questions/${question.slug}`} className="block h-full">
                <article className="group relative h-full flex flex-col bg-white dark:bg-slate-900 border-4 border-slate-100 dark:border-slate-800 rounded-[2.5rem] p-8 transition-all duration-300 hover:border-vibe-amber shadow-none hover:shadow-[12px_12px_0px_rgba(245,158,11,0.2)] hover:-translate-y-2">
                  
                  {/* Category Badge */}
                  <div className="mb-6 flex items-center justify-between">
                    <span className="bg-slate-50 dark:bg-white/5 text-slate-500 dark:text-slate-400 text-[10px] font-black px-4 py-1.5 rounded-xl uppercase tracking-tighter border-2 border-slate-100 dark:border-white/5 group-hover:border-vibe-amber/30 transition-colors">
                      {index % 2 === 0 ? 'ACADEMIC' : 'LIFESTYLE'}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-vibe-amber/10 flex items-center justify-center text-vibe-amber group-hover:bg-vibe-amber group-hover:text-white transition-all">
                       <MessageCircle className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Question text */}
                  <h3 className="font-black text-slate-900 dark:text-white text-2xl leading-tight mb-8 group-hover:text-vibe-amber transition-colors">
                    "{question.title}"
                  </h3>

                  {/* Stats & Metadata */}
                  <div className="mt-auto space-y-6">
                    <div className="flex items-center gap-6">
                       <div className="flex flex-col">
                          <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Views</span>
                          <span className="text-lg font-black text-slate-800 dark:text-slate-200">{question.views}</span>
                       </div>
                       <div className="flex flex-col">
                          <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Answers</span>
                          <span className="text-lg font-black text-slate-800 dark:text-slate-200">{question.answers}</span>
                       </div>
                    </div>

                    {/* Author row */}
                    <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-white/5 rounded-[1.5rem] border-2 border-transparent group-hover:border-vibe-amber/20 transition-all">
                      <Avatar className="h-12 w-12 border-2 border-white dark:border-slate-800 shadow-md">
                        <AvatarImage src={question.author.avatarUrl} alt={question.author.name} />
                        <AvatarFallback className="bg-vibe-amber/20 text-vibe-amber font-black">
                          {question.author.name.substring(0, 1).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col min-w-0">
                        <p className="text-sm font-black text-slate-950 dark:text-white truncate">{question.author.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 truncate">@{question.author.handle}</p>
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
