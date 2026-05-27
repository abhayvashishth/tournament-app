"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-white">
            Tournament App
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/tournaments"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Tournaments
            </Link>
            <Link
              href="/games"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Games
            </Link>
            <Link
              href="/leaderboard"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Leaderboard
            </Link>
          </div>

          {/* Sign In Button (Desktop) */}
        <button
  className=" relative bg-[#ffe600] text-black font-extrabold italic uppercase px-10 py-3 overflow-hidden border-2 border-[#f5d800] tracking-tight skew-x-[-12deg] transition-all duration-200 hover:scale-105 hover:brightness-95
  "
>
  {/* Dot pattern */}
  <span
    className=" absolute left-0 top-0 h-full w-16 opacity-40 bg-[radial-gradient(circle,_white_2px,_transparent_2px)] bg-[size:12px_12px]
    "
  />

  {/* Text */}
  <span className="relative block skew-x-[12deg]">
    SIGN IN
  </span>
</button>
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/95 border-t border-white/10">
          <div className="px-4 py-4 space-y-3">
            <Link
              href="/tournaments"
              className="block text-gray-300 hover:text-white py-2 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Tournaments
            </Link>
            <Link
              href="/games"
              className="block text-gray-300 hover:text-white py-2 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Games
            </Link>
            <Link
              href="/leaderboard"
              className="block text-gray-300 hover:text-white py-2 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Leaderboard
            </Link>
           <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full font-medium transition-colors whitespace-nowrap">
               Sign In
           </button>

          </div>
        </div>
      )}
    </nav>
  );
}
