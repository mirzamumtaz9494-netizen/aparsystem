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
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Feature Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-12 border-b border-slate-800">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">90-Day to 1-Yr Warranty</h4>
              <p className="text-xs text-slate-400 mt-1">Written hardware warranty on all chip-level repairs & refurbished units.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/20">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">100% Genuine OEM Spares</h4>
              <p className="text-xs text-slate-400 mt-1">Direct tie-ups with verified distributors for original screens, batteries & ICs.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/20">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Express Same-Day Turnaround</h4>
              <p className="text-xs text-slate-400 mt-1">Screen, battery, and SSD upgrades executed in under 90 minutes.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-amber-600/20 text-amber-400 border border-amber-500/20">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Zero-Fix, Zero-Fee</h4>
              <p className="text-xs text-slate-400 mt-1">Free 15-minute diagnosis. If we cannot fix your machine, you pay nothing.</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12">
          {/* Company Brief */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
                <Laptop className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                APAR<span className="text-blue-500 font-bold">SYSTEM</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Apar System is a premier IT hardware solutions provider, specializing in enterprise workstation sales, certified refurbished laptops, and master-level BGA chip repair services for corporate and retail clients.
            </p>
            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Authorized Service & Sales Partner • 12,000+ Repaired
              </div>
            </div>
          </div>

          {/* Quick Repair Services */}
          <div>
            <h5 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Repair Services</h5>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link href="/services#chip-level" className="hover:text-blue-400 transition">Motherboard Chip-Level</Link></li>
              <li><Link href="/services#screen-replace" className="hover:text-blue-400 transition">Laptop Screen Replacement</Link></li>
              <li><Link href="/services#liquid-damage" className="hover:text-blue-400 transition">Liquid Spill Ultrasonic Care</Link></li>
              <li><Link href="/services#ssd-ram" className="hover:text-blue-400 transition">RAM & NVMe SSD Upgrades</Link></li>
              <li><Link href="/services#battery-power" className="hover:text-blue-400 transition">Battery & Charging Ports</Link></li>
              <li><Link href="/services#hinge-repair" className="hover:text-blue-400 transition">Body & Hinge Fabrication</Link></li>
            </ul>
          </div>

          {/* Hardware Sales */}
          <div>
            <h5 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Hardware Sales</h5>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link href="/products?category=business-laptops" className="hover:text-blue-400 transition">Business Laptops (Dell / HP)</Link></li>
              <li><Link href="/products?category=refurbished-laptops" className="hover:text-blue-400 transition">Certified Refurbished (Grade A++)</Link></li>
              <li><Link href="/products?category=workstations" className="hover:text-blue-400 transition">High-End Workstations</Link></li>
              <li><Link href="/pc-builder" className="hover:text-blue-400 transition">Custom PC Configurator</Link></li>
              <li><Link href="/products?category=gaming-laptops" className="hover:text-blue-400 transition">Gaming Rigs & Laptops</Link></li>
              <li><Link href="/amc" className="hover:text-blue-400 transition">Corporate Bulk IT Deals</Link></li>
            </ul>
          </div>

          {/* Contact & Helpdesk */}
          <div>
            <h5 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Service Hub</h5>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>#42, Tech Park Avenue, Near Metro Station, Central IT Hub</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="tel:+919820012345" className="hover:text-blue-400 transition font-medium text-white">+91 98200 12345</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>support@aparsystem.com</span>
              </li>
              <li className="pt-2">
                <Link
                  href="/book-repair"
                  className="inline-flex items-center gap-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 px-3.5 py-2 rounded-lg transition"
                >
                  Schedule Doorstep Pickup <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 mt-6 border-t border-slate-800 text-xs text-slate-500 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 Apar System Solutions Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/track-ticket" className="hover:text-slate-300 transition">Track Ticket</Link>
            <Link href="/amc" className="hover:text-slate-300 transition">Corporate AMC</Link>
            <Link href="/admin" className="hover:text-slate-300 transition">Technician Portal</Link>
            <span>Terms of Service</span>
            <span>Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
