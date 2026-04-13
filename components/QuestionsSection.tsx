"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { DUMMY_QUESTIONS } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageCircle, Eye } from 'lucide-react';
import Link from 'next/link';

export interface QuestionsSectionProps {
  className?: string;
}

export const QuestionsSection = ({ className }: QuestionsSectionProps) => {
  return (
    <section id="questions" className={`py-20 bg-slate-50 ${className || ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-slate-900 inline-block relative"
          >
            Recent Questions
            <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-yellow-400 rounded-full"></span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DUMMY_QUESTIONS.map((question, index) => (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <Link href={`/questions/${question.slug}`}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-none shadow-md bg-white group cursor-pointer flex flex-col">
                  <CardHeader className="pb-3 border-b border-slate-50">
                    <h3 className="font-semibold text-lg text-slate-800 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                      {question.title}
                    </h3>
                  </CardHeader>
                  <CardContent className="flex-1 py-4 flex items-center">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8 ring-2 ring-indigo-50">
                        <AvatarImage src={question.author.avatarUrl} alt={question.author.name} />
                        <AvatarFallback className="bg-indigo-100 text-indigo-700 font-medium text-xs">
                          {question.author.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="text-sm">
                        <p className="font-medium text-slate-700">{question.author.name}</p>
                        <p className="text-slate-400 text-xs">@{question.author.handle}</p>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-3 pb-4 bg-slate-50/50 flex justify-between items-center text-slate-500 text-sm border-t border-slate-50">
                    <div className="flex items-center gap-1.5 bg-white px-2 py-1 rounded-md shadow-sm border border-slate-100">
                      <MessageCircle className="w-4 h-4 text-slate-400" />
                      <span className="font-medium">{question.answers}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Eye className="w-4 h-4 text-slate-400" />
                      <span>{question.views.toLocaleString()}</span>
                    </div>
                  </CardFooter>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
