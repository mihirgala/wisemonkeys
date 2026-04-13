"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { DUMMY_USERS } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { Users } from 'lucide-react';

export interface ActiveUsersSectionProps {
  className?: string;
}

export const ActiveUsersSection = ({ className }: ActiveUsersSectionProps) => {
  return (
    <section className={`py-20 bg-slate-50 ${className || ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-slate-900 inline-block relative"
          >
            Our Active Users
            <span className="absolute -bottom-2 left-0 w-full h-1 bg-green-400 rounded-full"></span>
          </motion.h2>
          <p className="mt-4 text-slate-500 max-w-2xl mx-auto text-lg pt-4">
            Meet the brightest minds actively contributing to the community.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {DUMMY_USERS.map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <Link href={`/u/${user.handle}`}>
                <Card className="h-full hover:-translate-y-2 hover:shadow-xl transition-all duration-300 border-none shadow-md bg-white group p-6 flex flex-col items-center text-center cursor-pointer">
                  <div className="relative mb-4">
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-400 to-indigo-500 rounded-full blur opacity-20 group-hover:opacity-60 transition-opacity" />
                    <Avatar className="h-20 w-20 ring-4 ring-white relative z-10 shadow-sm">
                      <AvatarImage src={user.avatarUrl} alt={user.name} />
                      <AvatarFallback className="bg-indigo-50 text-indigo-700 text-xl font-bold">
                        {user.name.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <h3 className="font-bold text-slate-800 text-lg group-hover:text-indigo-600 transition-colors">
                    {user.name}
                  </h3>
                  <p className="text-slate-400 text-sm font-medium mb-3 border-b border-slate-100 pb-3 w-full">
                    @{user.handle}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mt-auto bg-slate-50 px-3 py-1.5 rounded-full">
                    <Users className="w-3 h-3 text-indigo-500" />
                    {user.followers} Followers
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
