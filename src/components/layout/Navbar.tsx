"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // PRD Section 8: Top Navigation
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Academics", href: "/academics" },
    { name: "Admissions", href: "/admissions" },
    { name: "Life @ School", href: "/life-at-school" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed w-full z-50 bg-white shadow-md transition-all duration-300">
      {/* Top Header Section (Logo and Search) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 h-24">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center border-2 border-[#C5A059] shadow-inner">
                <span className="font-serif text-[#1E2A62] font-bold text-xl">GS</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl md:text-3xl font-bold text-[#1E2A62] tracking-wide uppercase">
                  Gokul School
                </span>
                <span className="text-[#C5A059] text-xs md:text-sm tracking-widest font-medium uppercase mt-0.5">
                  Kurnool
                </span>
              </div>
            </Link>
          </div>

          <div className="hidden lg:flex items-center ml-auto">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search this site" 
                className="px-4 py-3 bg-white text-gray-900 placeholder:text-gray-900 text-lg border-2 border-gray-400 rounded-lg focus:outline-none focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] w-80 shadow-sm"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#1E2A62] p-1.5 rounded-md cursor-pointer hover:bg-[#C5A059] transition-colors">
                <Search className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#1E2A62] hover:text-[#C5A059] focus:outline-none p-2"
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Bar Section (Navy Blue Background) */}
      <nav className="bg-[#1E2A62] hidden lg:block border-b-4 border-[#C5A059]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-6 h-14">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-white hover:text-[#C5A059] font-medium text-sm xl:text-base uppercase tracking-wider transition-colors relative group h-full flex items-center px-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-full h-1 bg-[#C5A059] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#1E2A62] border-t-4 border-[#C5A059]"
          >
            <div className="px-4 py-4 space-y-2">
              <div className="mb-4 relative">
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="pl-10 pr-4 py-2 w-full border border-white/20 bg-white/10 rounded-full text-white placeholder-white/50 text-sm focus:outline-none focus:border-[#C5A059]"
                />
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-white/50" />
              </div>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block px-4 py-3 rounded-md text-base font-medium text-white hover:text-[#1E2A62] hover:bg-[#C5A059] transition-colors uppercase tracking-wider"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
