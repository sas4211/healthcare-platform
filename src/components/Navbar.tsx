'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass-premium border-b border-white/[0.06] bg-obsidian-deep/75 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center space-x-2.5 group">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-primary via-accent to-secondary shadow-lg shadow-primary/20 transform group-hover:scale-105 transition-all duration-300">
            <svg
              className="w-6 h-6 text-white fill-none stroke-current"
              viewBox="0 0 24 24"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M4.5 16.5c-1.5-1.5-2.5-3.5-2.5-5.5s1-4 2.5-5.5" />
              <path d="M19.5 7.5c1.5 1.5 2.5 3.5 2.5 5.5s-1 4-2.5 5.5" />
              <circle cx="12" cy="12" r="4.5" />
              <path d="M12 2v5.5" />
              <path d="M12 16.5v5.5" />
            </svg>
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-gradient-purple-cyan">
            AMBNIS
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium tracking-wide text-gray-300 hover:text-white transition-colors py-2"
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary to-secondary rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <Link
            href="/get-started"
            className="btn-radiant px-6 py-2.5 rounded-full text-sm font-semibold text-white tracking-wide shadow-md"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 rounded-lg text-white hover:bg-white/5 transition-colors focus:outline-none"
          aria-label="Toggle menu"
        >
          <span
            className={`w-5 h-[2px] bg-white rounded transition-transform duration-300 ${
              isOpen ? 'rotate-45 translate-y-[5px]' : '-translate-y-[3px]'
            }`}
          />
          <span
            className={`w-5 h-[2px] bg-white rounded transition-opacity duration-300 my-[3px] ${
              isOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`w-5 h-[2px] bg-white rounded transition-transform duration-300 ${
              isOpen ? '-rotate-45 -translate-y-[5px]' : 'translate-y-[3px]'
            }`}
          />
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden absolute top-20 left-0 right-0 glass-premium border-b border-white/[0.08] bg-obsidian-deep/98 backdrop-blur-2xl py-8 px-6 shadow-2xl z-40"
          >
            <div className="flex flex-col space-y-6">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    onClick={() => setIsOpen(false)}
                    href={link.href}
                    className={`text-lg font-medium tracking-wide py-1 transition-colors ${
                      isActive
                        ? 'text-primary font-semibold'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="h-[1px] bg-white/[0.08]" />
              <Link
                href="/get-started"
                onClick={() => setIsOpen(false)}
                className="btn-radiant w-full py-3.5 rounded-full text-center text-base font-semibold text-white tracking-wide shadow-md"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
