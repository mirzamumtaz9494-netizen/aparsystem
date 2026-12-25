'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Laptop, 
  ShieldCheck, 
  Phone, 
  Mail, 
  MapPin, 
  Award, 
  CheckCircle2, 
  Clock,
  ArrowRight
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300 pt-16 pb-8 border-t border-amber-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Feature Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-12 border-b border-stone-800">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-amber-400/15 text-amber-400 border border-amber-400/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">90-Day to 1-Yr Warranty</h4>
              <p className="text-xs text-stone-400 mt-1">Written hardware warranty on all chip-level repairs &amp; refurbished units.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">100% Genuine OEM Spares</h4>
              <p className="text-xs text-stone-400 mt-1">Original Dell, HP, Lenovo &amp; Toshiba screens, batteries &amp; ICs.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-amber-400/15 text-amber-400 border border-amber-400/30">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Express Same-Day Turnaround</h4>
              <p className="text-xs text-stone-400 mt-1">Screen, battery, and SSD upgrades executed in under 90 minutes.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-amber-400/15 text-amber-300 border border-amber-400/30">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Zero-Fix, Zero-Fee</h4>
              <p className="text-xs text-stone-400 mt-1">Free 15-minute diagnosis. If we cannot fix your machine, you pay nothing.</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12">
          {/* Company Brief */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-amber-400 flex items-center justify-center text-stone-950 font-bold">
                <Laptop className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                APAR<span className="text-amber-400 font-bold">SYSTEMS</span>
              </span>
            </Link>
            <p className="text-sm text-stone-400 leading-relaxed max-w-sm">
              Apar Systems &amp; Laptops specializes in corporate laptop &amp; desktop sales, rentals, hardware upgradation, data recovery, networking, CCTV installation, and master chip-level servicing.
            </p>
            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-900 border border-amber-500/30 text-xs text-amber-200">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                Chenoy Trade Center • 12,000+ Systems Serviced
              </div>
            </div>
          </div>

          {/* Quick Repair Services */}
          <div>
            <h5 className="text-sm font-bold uppercase tracking-wider text-amber-400 mb-4">Repair Services</h5>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li><Link href="/services#chip-level" className="hover:text-amber-300 transition">Motherboard Chip-Level</Link></li>
              <li><Link href="/services#screen-replace" className="hover:text-amber-300 transition">Laptop Screen Replacement</Link></li>
              <li><Link href="/services#liquid-damage" className="hover:text-amber-300 transition">Liquid Spill Ultrasonic Care</Link></li>
              <li><Link href="/services#ssd-ram" className="hover:text-amber-300 transition">RAM &amp; NVMe SSD Upgrades</Link></li>
              <li><Link href="/services#data-recovery" className="hover:text-amber-300 transition">Data Recovery &amp; OS Setup</Link></li>
              <li><Link href="/services#hinge-repair" className="hover:text-amber-300 transition">Body &amp; Hinge Fabrication</Link></li>
            </ul>
          </div>

          {/* Hardware Sales */}
          <div>
            <h5 className="text-sm font-bold uppercase tracking-wider text-amber-400 mb-4">Hardware &amp; Solutions</h5>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li><Link href="/products?category=business-laptops" className="hover:text-amber-300 transition">Business Laptops (Dell / HP)</Link></li>
              <li><Link href="/products?category=refurbished-laptops" className="hover:text-amber-300 transition">Certified Refurbished (Grade A++)</Link></li>
              <li><Link href="/products?category=workstations" className="hover:text-amber-300 transition">High-End Workstations</Link></li>
              <li><Link href="/pc-builder" className="hover:text-amber-300 transition">Custom PC Configurator</Link></li>
              <li><Link href="/products?category=gaming-laptops" className="hover:text-amber-300 transition">Gaming Rigs &amp; Laptops</Link></li>
              <li><Link href="/amc" className="hover:text-amber-300 transition">Corporate AMC &amp; Rentals</Link></li>
            </ul>
          </div>

          {/* Contact & Helpdesk */}
          <div>
            <h5 className="text-sm font-bold uppercase tracking-wider text-amber-400 mb-4">Service Hub</h5>
            <ul className="space-y-3 text-sm text-stone-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>#250, II Floor, C-Block, Chenoy Trade Center, Parklane, Secunderabad - 500003</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <a href="tel:+918686755610" className="hover:text-amber-300 transition font-medium text-white">+91 86867 55610</a>
                  <a href="tel:+919030131800" className="hover:text-amber-300 transition font-medium text-white">+91 90301 31800</a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>support@aparsystem.com</span>
              </li>
              <li className="pt-2">
                <Link
                  href="/book-repair"
                  className="inline-flex items-center gap-2 text-xs font-extrabold text-stone-950 bg-amber-400 hover:bg-amber-500 px-3.5 py-2 rounded-lg transition"
                >
                  Schedule Doorstep Pickup <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 mt-6 border-t border-stone-800 text-xs text-stone-500 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 Apar Systems &amp; Laptops. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/amc" className="hover:text-amber-300 transition">Corporate AMC</Link>
            <Link href="/services" className="hover:text-amber-300 transition">All Services</Link>
            <Link href="/products" className="hover:text-amber-300 transition">Hardware Catalog</Link>
            <span>Terms of Service</span>
            <span>Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
