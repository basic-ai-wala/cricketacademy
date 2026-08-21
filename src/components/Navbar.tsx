"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Programs', path: '/programs' },
    { name: 'Schedule', path: '/schedule' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-surface-900 sticky top-0 z-50 shadow-xl border-b border-surface-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-black text-white tracking-tight">
              CRICKET<span className="text-brand-500">ACADEMY</span>
            </Link>
          </div>
          <div className="hidden md:flex space-x-1 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                  pathname === link.path
                    ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                    : 'text-surface-300 hover:text-white hover:bg-surface-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pl-4 ml-2 border-l border-surface-700 flex items-center gap-3">
              <Link 
                href="/login" 
                className="text-surface-300 hover:text-white font-bold text-sm transition-colors"
              >
                Login
              </Link>
              <Link 
                href="/registration" 
                className="bg-white text-surface-900 hover:bg-surface-100 px-5 py-2 rounded-full text-sm font-bold shadow-md transition-all transform hover:-translate-y-0.5"
              >
                Join Now
              </Link>
            </div>
          </div>
          
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-surface-300 hover:text-white focus:outline-none"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-surface-900 border-b border-surface-800 shadow-xl pb-4">
          <div className="px-2 pt-2 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-xl text-base font-bold ${
                  pathname === link.path
                    ? 'bg-brand-500 text-white'
                    : 'text-surface-300 hover:bg-surface-800 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 mt-2 border-t border-surface-800 grid grid-cols-2 gap-3 px-3">
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="w-full text-center px-4 py-3 rounded-xl border border-surface-700 text-surface-300 font-bold hover:bg-surface-800"
              >
                Login
              </Link>
              <Link
                href="/registration"
                onClick={() => setIsOpen(false)}
                className="w-full text-center px-4 py-3 rounded-xl bg-white text-surface-900 font-bold"
              >
                Join Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
