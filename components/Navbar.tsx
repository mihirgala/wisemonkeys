"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import logo from "@/assets/logo.svg"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown, FileText, HelpCircle, Menu, X } from 'lucide-react';

export interface NavbarProps {
  className?: string;
}

export const Navbar = ({ className }: NavbarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);



  // Lock / unlock scroll when mobile menu opens
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // Close on outside click
  useEffect(() => {
    if (!mobileOpen) return;
    const handler = (e: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [mobileOpen]);

  return (
    <nav className={`fixed top-4 md:top-5 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl md:rounded-3xl shadow-xl shadow-slate-200/20 dark:shadow-none transition-all ${className || ''}`}>
      <div className="px-5 md:px-8">
        <div className="flex justify-between items-center h-16 md:h-18">

          {/* Logo */}
          <div className="shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative">
                <Image src={logo} alt="Wisemonkeys" width={36} height={36} priority className="relative" />
              </div>
              <span className="text-lg md:text-xl font-bold tracking-tight text-slate-900 dark:text-white transition-colors">Wisemonkeys</span>
            </Link>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-6">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1.5 font-bold text-sm text-slate-600 dark:text-slate-300 hover:text-primary transition-colors outline-none cursor-pointer">
                  Create <ChevronDown className="w-4 h-4 opacity-50" strokeWidth={2.5} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl dark:bg-slate-900">
                <DropdownMenuItem className="cursor-pointer rounded-xl px-3.5 py-2.5 text-sm font-bold hover:bg-vibe-pink/5 hover:text-vibe-pink flex items-center gap-3 transition-all mb-1">
                  <div className="w-7 h-7 bg-vibe-pink/10 rounded-lg flex items-center justify-center">
                    <FileText className="w-3.5 h-3.5 text-vibe-pink" />
                  </div>
                  <span>Blog Post</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer rounded-xl px-3.5 py-2.5 text-sm font-bold hover:bg-vibe-amber/5 hover:text-vibe-amber flex items-center gap-3 transition-all">
                  <div className="w-7 h-7 bg-vibe-amber/10 rounded-lg flex items-center justify-center">
                    <HelpCircle className="w-3.5 h-3.5 text-vibe-amber" />
                  </div>
                  <span>Question Post</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>


            <Button className="rounded-xl md:rounded-2xl px-6 md:px-7 h-10 md:h-11 bg-primary text-white font-bold hover:bg-primary/95 shadow-lg shadow-primary/20 transition-all active:scale-[0.98] text-sm md:text-base">
              Sign In
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center gap-3">
            <button
              className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-white border border-slate-200 dark:border-slate-700 transition-all active:scale-95"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" strokeWidth={2.5} /> : <Menu className="w-5 h-5" strokeWidth={2.5} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          ref={drawerRef}
          className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 px-6 pb-8 pt-6 flex flex-col gap-4 rounded-b-3xl shadow-2xl"
        >
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Make your mark</span>
          <Link
            href="#"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-4 px-4 py-4 rounded-2xl bg-vibe-pink/5 hover:bg-vibe-pink/10 text-pink-700 dark:text-pink-300 font-bold transition-all border border-vibe-pink/20"
          >
            <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm">
              <FileText className="w-5 h-5" />
            </div>
            Blog Post
          </Link>
          <Link
            href="#"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-4 px-4 py-4 rounded-2xl bg-vibe-amber/5 hover:bg-vibe-amber/10 text-amber-700 dark:text-amber-300 font-bold transition-all border border-vibe-amber/20"
          >
            <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm">
              <HelpCircle className="w-5 h-5" />
            </div>
            Question Post
          </Link>

          <Button
            className="w-full h-14 rounded-2xl bg-primary text-white font-bold shadow-lg shadow-primary/20 active:scale-[0.98] transition-all"
            onClick={() => setMobileOpen(false)}
          >
            Sign In
          </Button>
        </div>
      )}
    </nav>
  );
};
