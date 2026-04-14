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
    <section className={`py-32 bg-background overflow-hidden relative ${className || ''}`}>
      
      {/* Decorative background shape */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-vibe-sky/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-20">
        {/* Heading */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 bg-vibe-sky/20 text-vibe-sky text-xs font-black uppercase tracking-widest rounded-xl mb-6">
              🐒 The Elite Troop
            </span>
            <h2 className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white leading-[0.9] tracking-tighter flex flex-col items-center gap-4">
              Meet our
              <span className="text-vibe-sky relative rotate-[-1deg] inline-block">
                Top Monkeys.
                <svg className="absolute -bottom-2 left-0 w-full text-vibe-sky/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 25 10, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="6" />
                </svg>
              </span>
            </h2>
            <p className="mt-8 text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-bold leading-tight">
              The high-fiving, answer-giving, blog-writing legends of our community. ✨
            </p>
          </motion.div>
        </div>
      </div>

      {/* Infinite Horizontal Scroller */}
      <div className="relative w-full">
        <div className="flex overflow-hidden group">
          <motion.div 
            className="flex gap-12 py-10 px-6 whitespace-nowrap"
            animate={{
              x: [0, -1032], 
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            whileHover={{ animationPlayState: 'paused' }}
          >
            {[...DUMMY_USERS, ...DUMMY_USERS].map((user, index) => (
              <div
                key={`${user.id}-${index}`}
                className="w-[300px] flex-shrink-0"
              >
                <Link href={`/u/${user.handle}`} className="block">
                  <div className={`relative bg-white dark:bg-slate-900 border-4 border-slate-100 dark:border-slate-800 rounded-[3rem] p-8 transition-all duration-300 hover:border-vibe-sky hover:shadow-[12px_12px_0px_rgba(14,165,233,0.15)] hover:-translate-y-2 ${index % 2 === 0 ? 'rotate-2' : '-rotate-1 hover:rotate-0'}`}>
                    
                    <div className="flex flex-col items-center">
                      <div className="relative mb-6">
                        <Avatar className="h-48 w-48 rounded-[2rem] border-4 border-white dark:border-slate-800 shadow-2xl relative z-10 transform group-hover:scale-105 transition-transform duration-500">
                          <AvatarImage src={user.avatarUrl} alt={user.name} className="object-cover" />
                          <AvatarFallback className="bg-vibe-sky/10 text-vibe-sky text-4xl font-black">
                            {user.name.substring(0, 1).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        {/* Decorative sticker shape background */}
                        <div className="absolute -inset-4 bg-vibe-sky/10 rounded-full blur-xl -z-10 group-hover:bg-vibe-sky/20 transition-colors" />
                      </div>

                      <div className="text-center mb-6">
                        <h3 className="text-xl font-black text-slate-950 dark:text-white truncate px-2 mb-1">
                          {user.name}
                        </h3>
                        <span className="px-3 py-1 bg-vibe-sky/10 text-vibe-sky text-[10px] font-black rounded-lg uppercase tracking-widest">
                          @{user.handle}
                        </span>
                      </div>

                      <div className="w-full flex items-center justify-between pt-6 border-t-4 border-dashed border-slate-50 dark:border-slate-800">
                        <div className="flex flex-col">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Followers</span>
                          <span className="text-lg font-black text-slate-800 dark:text-white">{user.followers}</span>
                        </div>
                        <div className="h-12 w-12 rounded-2xl bg-slate-950 text-white flex items-center justify-center hover:bg-vibe-sky transition-colors shadow-lg">
                          <Users className="w-5 h-5" />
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
