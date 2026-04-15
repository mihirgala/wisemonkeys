"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { DUMMY_USERS } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { Info, Users } from 'lucide-react';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

export interface ActiveUsersSectionProps {
  className?: string;
}

export const ActiveUsersSection = ({ className }: ActiveUsersSectionProps) => {
  return (
    <section className={`py-28 bg-background overflow-hidden relative ${className || ''}`}>
      
      {/* Decorative background shape */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vibe-sky/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-vibe-lime/3 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-14">
        {/* Heading */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1 bg-vibe-sky/10 rounded-full border-2 border-vibe-sky/20 mb-8 mx-auto group cursor-help">
              <Users className="w-3.5 h-3.5 text-vibe-sky group-hover:scale-120 transition-transform" strokeWidth={3} />
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-vibe-sky">The Elite Troop</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white leading-[0.95] tracking-tighter">
              The Wise <span className="text-vibe-sky relative inline-block">
                Troop.
                <svg className="absolute -bottom-3 left-0 w-full text-vibe-sky/30 h-3" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 25 10, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="4" />
                </svg>
              </span>
            </h2>
            <p className="mt-8 text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-bold leading-tight">
              Meet the humans behind the most helpful answers and insightful blogs. ✨
            </p>
          </motion.div>
        </div>
      </div>

      {/* Infinite Horizontal Scroller - High Energy */}
      <div className="relative w-full">
        <div className="flex overflow-hidden group">
          <motion.div 
            className="flex gap-8 py-12 px-4 whitespace-nowrap"
            animate={{
              x: [0, -832], 
            }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            }}
            whileHover={{ animationPlayState: 'paused' }}
          >
            {[...DUMMY_USERS, ...DUMMY_USERS].map((user, index) => (
              <div
                key={`${user.id}-${index}`}
                className="w-[260px] flex-shrink-0"
              >
                <Link href={`/u/${user.handle}`} className="block group">
                  <div className={`relative bg-white dark:bg-slate-900 border-2 border-slate-50 dark:border-slate-800 rounded-[2.5rem] p-7 transition-all duration-500 hover:border-vibe-sky/30 hover:shadow-[0_40px_80px_-20px_rgba(14,165,233,0.2)] hover:-translate-y-2.5 ${index % 2 === 0 ? 'rotate-1' : '-rotate-1'} hover:rotate-0`}>
                    
                    <div className="flex flex-col items-center">
                      <div className="relative mb-6">
                        {/* Decorative circle behind avatar */}
                        <div className="absolute -inset-3 bg-gradient-to-tr from-vibe-sky/20 to-transparent rounded-full blur-xl group-hover:scale-110 transition-transform" />
                        
                        <Avatar className="h-32 w-32 rounded-[2rem] border-3 border-white dark:border-slate-800 shadow-2xl relative z-10 transform group-hover:scale-105 transition-transform duration-500">
                          <AvatarImage src={user.avatarUrl} alt={user.name} className="object-cover" />
                          <AvatarFallback className="bg-vibe-sky/10 text-vibe-sky text-3xl font-black">
                            {user.name.substring(0, 1).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                      </div>

                      <div className="text-center mb-6">
                        <h3 className="text-xl font-black text-slate-900 dark:text-white truncate px-2 mb-1.5">
                          {user.name}
                        </h3>
                        <span className="px-2.5 py-1 bg-vibe-sky/10 text-vibe-sky text-[9px] font-black rounded-lg uppercase tracking-widest border border-vibe-sky/20">
                          @{user.handle}
                        </span>
                      </div>

                      <div className="w-full flex items-center justify-between pt-6 border-t-2 border-dashed border-slate-50 dark:border-slate-800">
                        <div className="flex flex-col">
                          <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Followers</span>
                          <span className="text-lg font-black text-slate-800 dark:text-white">{user.followers}</span>
                        </div>
                        <div className="h-11 w-11 rounded-xl bg-slate-900 text-white flex items-center justify-center hover:bg-vibe-sky transition-colors shadow-xl shadow-slate-900/10">
                          <Users className="w-5 h-5" strokeWidth={2.5} />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
