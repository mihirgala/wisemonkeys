"use client";

import React from 'react';
import { motion } from 'framer-motion';

export interface AboutUsSectionProps {
  className?: string;
}

export const AboutUsSection = ({ className }: AboutUsSectionProps) => {
  return (
    <section className={`py-24 relative overflow-hidden bg-slate-900 text-white ${className || ''}`}>
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-500/20 to-transparent pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
              Knowledge is <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Power.</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full mb-8" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="prose prose-invert prose-lg"
          >
            <p className="text-slate-300 leading-relaxed">
              This is a platform to prove it. Also it is believed that knowledge is free and abundant in nature and so we believe in it.
            </p>
            <p className="text-slate-300 leading-relaxed mt-4">
              Hence keeping this in mind this platform is developed so that people can exchange their ideas, knowledge and experiences for the betterment of the world. We are a bunch of young minds trying to develop an environment to deliver knowledge to the society.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
