import React from 'react';
import Link from 'next/link';

export interface FooterProps {
  className?: string;
}

export const Footer = ({ className }: FooterProps) => {
  return (
    <footer className={`relative mt-20 mb-10 mx-auto w-[95%] max-w-7xl overflow-hidden bg-[#0D3B3C] dark:bg-[#051a1a] rounded-[3rem] p-12 md:p-16 text-[#a8c8c8] dark:text-[#6a9e9e] ${className || ''}`}>
      
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-vibe-sky/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-vibe-pink/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-white/10">
          <div className="flex flex-col gap-6">
            <Link href="/" className="inline-block group">
              <span className="text-3xl font-black bg-gradient-to-r from-vibe-sky via-vibe-amber to-vibe-pink bg-clip-text text-transparent group-hover:scale-105 transition-transform inline-block">
                Wisemonkeys
              </span>
            </Link>
            <p className="max-w-xs text-base font-medium leading-relaxed opacity-80">
              An initiative to build a community where knowledge is shared freely. Your ultimate platform for asking questions and sharing insights. ✨
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-2">
            <div>
              <h4 className="text-white font-black uppercase text-[10px] tracking-[0.2em] mb-6">Platform</h4>
              <ul className="space-y-3 text-sm font-bold">
                <li><Link href="/" className="hover:text-vibe-sky transition-colors flex items-center gap-2 group"><div className="w-1 h-1 rounded-full bg-vibe-sky opacity-0 group-hover:opacity-100 transition-opacity"/>Home</Link></li>
                <li><Link href="/blogs" className="hover:text-vibe-pink transition-colors flex items-center gap-2 group"><div className="w-1 h-1 rounded-full bg-vibe-pink opacity-0 group-hover:opacity-100 transition-opacity"/>Blogs</Link></li>
                <li><Link href="/questions" className="hover:text-vibe-amber transition-colors flex items-center gap-2 group"><div className="w-1 h-1 rounded-full bg-vibe-amber opacity-0 group-hover:opacity-100 transition-opacity"/>Questions</Link></li>
                <li><Link href="/contact" className="hover:text-vibe-sky transition-colors flex items-center gap-2 group"><div className="w-1 h-1 rounded-full bg-vibe-sky opacity-0 group-hover:opacity-100 transition-opacity"/>Contact Us</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-black uppercase text-[10px] tracking-[0.2em] mb-6">Legal</h4>
              <ul className="space-y-3 text-sm font-bold">
                <li><Link href="/legals/terms-and-conditions" className="hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link href="/legals/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/legals/cookies-policy" className="hover:text-white transition-colors">Cookie Policy</Link></li>
                <li><Link href="/legals/nomenclature" className="hover:text-white transition-colors">Points Nomenclature</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm font-bold">© {new Date().getFullYear()} Wisemonkeys. Built for the curious. 🚀</p>
          <div className="flex gap-8">
            <span className="cursor-pointer font-black text-[10px] uppercase tracking-widest hover:text-vibe-sky transition-colors">Twitter</span>
            <span className="cursor-pointer font-black text-[10px] uppercase tracking-widest hover:text-vibe-sky transition-colors">LinkedIn</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
