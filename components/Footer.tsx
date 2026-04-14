import React from 'react';
import Link from 'next/link';

export interface FooterProps {
  className?: string;
}

export const Footer = ({ className }: FooterProps) => {
  return (
    <footer className={`bg-[#0a3434] dark:bg-[#050f0f] text-[#a8c8c8] dark:text-[#6a9e9e] py-12 ${className || ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-[#116466]/40 dark:border-[#116466]/20">
          <div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#4ecdc4] to-[#80e8e0] bg-clip-text text-transparent mb-4 inline-block">
              Wisemonkeys
            </span>
            <p className="max-w-xs text-sm leading-relaxed">
              An initiative to build a community where knowledge is shared freely. Your ultimate platform for asking questions and sharing insights.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/blogs" className="hover:text-white transition-colors">Blogs</Link></li>
              <li><Link href="/questions" className="hover:text-white transition-colors">Questions</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Legal Actions</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/legals/terms-and-conditions" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/legals/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/legals/cookies-policy" className="hover:text-white transition-colors">Cookie Policy</Link></li>
              <li><Link href="/legals/nomenclature" className="hover:text-white transition-colors">Points Nomenclature</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© {new Date().getFullYear()} Wisemonkeys. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span className="cursor-pointer hover:text-white transition-colors">Twitter</span>
            <span className="cursor-pointer hover:text-white transition-colors">LinkedIn</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
