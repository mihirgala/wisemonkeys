import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown, FileText, HelpCircle } from 'lucide-react';

export interface NavbarProps {
  className?: string;
}

export const Navbar = ({ className }: NavbarProps) => {
  return (
    <nav className={`fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 ${className || ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Left */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Wisemonkeys
              </span>
            </Link>
          </div>

          {/* Actions Right */}
          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 font-medium">
                  Create Post <ChevronDown className="w-4 h-4 ml-1 opacity-70" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 p-2 rounded-xl border-gray-100 shadow-xl">
                <DropdownMenuItem className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-50 flex items-center gap-2 transition-colors">
                  <FileText className="w-4 h-4 text-blue-500" />
                  <span>Blog Post</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-50 flex items-center gap-2 transition-colors">
                  <HelpCircle className="w-4 h-4 text-green-500" />
                  <span>Question Post</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button className="rounded-full px-6 bg-slate-900 text-white hover:bg-slate-800 shadow-md transition-all">
              Sign In
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
