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
    <nav className={`fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl border-2 border-[#116466]/20 dark:border-primary/30 rounded-[2rem] shadow-[0_8px_32px_rgba(0,0,0,0.1)] transition-all ${className || ''}`}>
      <div className="px-6 md:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <div className="shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute -inset-1 bg-vibe-amber rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity" />
                <Image src={logo} alt="Wisemonkeys" width={48} height={48} priority className="relative" />
              </div>
              <span className="text-2xl font-black tracking-tighter text-[#116466] dark:text-white group-hover:text-primary transition-colors">Wisemonkeys</span>
            </Link>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-6">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 font-black text-sm uppercase tracking-widest text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors outline-none cursor-pointer">
                  Create <ChevronDown className="w-4 h-4 opacity-70" strokeWidth={3} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 p-3 rounded-[1.5rem] border-4 border-[#116466]/20 shadow-2xl dark:bg-slate-900 dark:border-primary/30">
                <DropdownMenuItem className="cursor-pointer rounded-2xl px-4 py-3 text-sm font-black hover:bg-vibe-pink/10 hover:text-vibe-pink flex items-center gap-3 transition-all mb-1">
                  <div className="w-8 h-8 bg-vibe-pink/20 rounded-xl flex items-center justify-center">
                    <FileText className="w-4 h-4 text-vibe-pink" />
                  </div>
                  <span>Blog Post</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer rounded-2xl px-4 py-3 text-sm font-black hover:bg-vibe-amber/10 hover:text-vibe-amber flex items-center gap-3 transition-all">
                  <div className="w-8 h-8 bg-vibe-amber/20 rounded-xl flex items-center justify-center">
                    <HelpCircle className="w-4 h-4 text-vibe-amber" />
                  </div>
                  <span>Question Post</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>


            <Button className="rounded-2xl px-8 h-12 bg-primary text-white font-black uppercase tracking-widest hover:bg-primary/90 shadow-[4px_4px_0px_#0d4f51] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[6px_6px_0px_#0d4f51] transition-all active:translate-x-0 active:translate-y-0 active:shadow-none">
              Sign In
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center gap-3">
            <button
              className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-[#116466] dark:text-white transition-all active:scale-95 border-2 border-transparent active:border-primary/30"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" strokeWidth={3} /> : <Menu className="w-6 h-6" strokeWidth={3} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          ref={drawerRef}
          className="md:hidden bg-white dark:bg-slate-900 border-t-2 border-[#116466]/10 dark:border-primary/20 px-6 pb-8 pt-6 flex flex-col gap-4 rounded-b-[2rem] shadow-2xl"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 mb-1">Make your mark</span>
          <Link
            href="#"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-4 px-4 py-4 rounded-2xl bg-vibe-pink/10 hover:bg-vibe-pink/20 text-pink-700 dark:text-pink-300 font-black transition-all"
          >
            <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm">
              <FileText className="w-5 h-5" />
            </div>
            Blog Post
          </Link>
          <Link
            href="#"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-4 px-4 py-4 rounded-2xl bg-vibe-amber/10 hover:bg-vibe-amber/20 text-amber-700 dark:text-amber-300 font-black transition-all"
          >
            <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm">
              <HelpCircle className="w-5 h-5" />
            </div>
            Question Post
          </Link>

          <Button
            className="w-full h-14 rounded-2xl bg-primary text-white font-black uppercase tracking-widest shadow-lg active:scale-[0.98] transition-all"
            onClick={() => setMobileOpen(false)}
          >
            Sign In
          </Button>
        </div>
      )}
    </nav>
  );
};
