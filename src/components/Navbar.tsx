'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Laptop, 
  Wrench, 
  Cpu, 
  Building2, 
  Menu, 
  X, 
  CalendarCheck
} from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Systems & Laptops', href: '/products', icon: Laptop },
    { name: 'Repairs & Services', href: '/services', icon: Wrench },
    { name: 'Custom PC Builder', href: '/pc-builder', icon: Cpu },
    { name: 'Corporate AMC', href: '/amc', icon: Building2 },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#fffaf7]/95 backdrop-blur-md border-b border-[#ead8cf] shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Identity */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-[#b94a2f] flex items-center justify-center text-white shadow-md shadow-[#b94a2f]/25 group-hover:bg-[#9e3b23] transition">
              <Laptop className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tight text-stone-900 group-hover:text-[#b94a2f] transition">
                  APAR<span className="text-[#b94a2f] font-bold">SYSTEMS</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-300 px-1.5 py-0.5 rounded-sm">
                  PRO
                </span>
              </div>
              <p className="text-[11px] font-medium text-stone-500 tracking-wide">
                Sales • Services • Rental • Upgradation • AMC
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#fdf0eb] text-[#b94a2f]'
                      : 'text-stone-700 hover:text-[#b94a2f] hover:bg-[#fdf0eb]/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#b94a2f]' : 'text-stone-400'}`} />
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/book-repair"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#b94a2f] hover:bg-[#9e3b23] active:bg-[#832f1b] rounded-lg shadow-sm shadow-[#b94a2f]/25 transition"
            >
              <CalendarCheck className="w-4 h-4" />
              Book Repair
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-[#fdf0eb] focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#ead8cf] bg-[#fffaf7] px-4 pt-3 pb-6 space-y-2 shadow-lg">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-semibold ${
                  isActive
                    ? 'bg-[#fdf0eb] text-[#b94a2f]'
                    : 'text-stone-800 hover:bg-[#fdf0eb]/60'
                }`}
              >
                <Icon className="w-5 h-5 text-[#b94a2f]" />
                {link.name}
              </Link>
            );
          })}

          <div className="pt-4 border-t border-[#ead8cf] flex flex-col gap-2">
            <Link
              href="/book-repair"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 px-4 rounded-lg text-sm font-bold text-white bg-[#b94a2f] hover:bg-[#9e3b23]"
            >
              Book Service / Free Diagnostics
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
