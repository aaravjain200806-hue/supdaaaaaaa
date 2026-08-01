'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Rocket, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#030712]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 flex items-center justify-center text-white font-extrabold text-lg shadow-[0_0_20px_rgba(56,189,248,0.4)] group-hover:scale-105 transition-transform">
            C
          </div>
          <div>
            <span className="font-extrabold text-lg tracking-tight text-white group-hover:text-cyan-400 transition-colors">
              Clash of Coders
            </span>
            <span className="ml-1.5 text-xs font-semibold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              3.0
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1 bg-white/5 backdrop-blur-md p-1.5 rounded-full border border-white/10">
          <a
            href="#about"
            className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
          >
            About
          </a>
          <a
            href="#tracks"
            className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
          >
            Tracks
          </a>
          <a
            href="#timeline"
            className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
          >
            Timeline
          </a>
          <a
            href="#prizes"
            className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
          >
            Prizes
          </a>
          <a
            href="#guests"
            className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
          >
            Guests
          </a>
          <a
            href="#booth"
            className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
          >
            Badge Booth
          </a>
          <a
            href="#faq"
            className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
          >
            FAQ
          </a>
        </div>

        {/* CTA Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#booth"
            className="btn-solar px-6 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2"
          >
            <Rocket className="w-4 h-4" />
            Register Now
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#090d16]/95 backdrop-blur-2xl border-b border-white/10 px-6 py-6 space-y-4">
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-300 hover:text-cyan-400 font-medium text-base"
          >
            About
          </a>
          <a
            href="#tracks"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-300 hover:text-cyan-400 font-medium text-base"
          >
            Tracks
          </a>
          <a
            href="#timeline"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-300 hover:text-cyan-400 font-medium text-base"
          >
            Timeline
          </a>
          <a
            href="#prizes"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-300 hover:text-cyan-400 font-medium text-base"
          >
            Prizes
          </a>
          <a
            href="#guests"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-300 hover:text-cyan-400 font-medium text-base"
          >
            Guests
          </a>
          <a
            href="#booth"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-300 hover:text-cyan-400 font-medium text-base"
          >
            Badge Booth
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-300 hover:text-cyan-400 font-medium text-base"
          >
            FAQ
          </a>
          <a
            href="#booth"
            onClick={() => setMobileMenuOpen(false)}
            className="btn-solar w-full py-3 rounded-xl font-semibold text-center flex items-center justify-center gap-2 mt-4"
          >
            <Rocket className="w-4 h-4" />
            Register Now
          </a>
        </div>
      )}
    </nav>
  );
}
