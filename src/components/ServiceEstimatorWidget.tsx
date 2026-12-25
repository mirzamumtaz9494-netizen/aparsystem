'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Wrench, ArrowRight, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';

interface ServiceDetailMap {
  [key: string]: { 
    serviceName: string;
    time: string; 
    warranty: string;
    scope: string;
    partsUsed: string;
  };
}

const SERVICE_DETAILS: ServiceDetailMap = {
  'screen': { 
    serviceName: 'Original Screen & Display Panel Replacement',
    time: '45 - 90 mins', 
    warranty: '90-Day Written Warranty',
    scope: 'Original IPS / 144Hz panels with zero dead-pixel guarantee and precision bezel alignment.',
    partsUsed: '100% Factory OEM Panels (Dell, HP, Lenovo, Apple)'
  },
  'chip-level': { 
    serviceName: 'Motherboard BGA & Silicon Chip-Level Repair',
    time: '24 - 48 hours', 
    warranty: '90-Day Written Warranty',
    scope: 'Microscopic trace restoration, thermal camera short-circuit isolation, charging IC & MOSFET rework.',
    partsUsed: 'Original Semiconductor ICs & Capacitors'
  },
  'battery': { 
    serviceName: 'Battery Replacement & DC Jack Service',
    time: '30 mins (Express)', 
    warranty: '6 to 12 Months Warranty',
    scope: 'Grade-A tested battery cells with certified health cycles and reinforced DC charging port soldering.',
    partsUsed: 'Certified High-Capacity Battery Packs'
  },
  'liquid': { 
    serviceName: 'Liquid Spill & Ultrasonic Decontamination',
    time: '24 hours', 
    warranty: 'Hardware Restoration Warranty',
    scope: 'Multi-stage ultrasonic chemical wash to halt corrosive galvanic oxidation on motherboard traces.',
    partsUsed: 'Specialized PCB Electronics Solvent'
  },
  'ssd-upgrade': { 
    serviceName: 'High-Speed NVMe SSD & RAM Upgrade',
    time: '30 - 60 mins', 
    warranty: '3 to 5 Years Hardware Warranty',
    scope: 'Upgrade to ultra-fast PCIe Gen4 NVMe with bit-for-bit OS cloning and corporate BitLocker intact.',
    partsUsed: 'Crucial, Samsung, Western Digital Gen4'
  },
  'hinge': { 
    serviceName: 'Laptop Hinge & Chassis Body Fabrication',
    time: '2 - 4 hours', 
    warranty: 'Structural Integrity Warranty',
    scope: 'Precision brass threaded insert grafting and industrial chemical resin bonding to restore loose lids.',
    partsUsed: 'Reinforced Brass Nut Mountings'
  },
  'overheating': { 
    serviceName: 'Internal Cooling Overhaul & Thermal Service',
    time: '45 mins', 
    warranty: 'Thermal Stability Guarantee',
    scope: 'Ultra-sonic fan de-dusting, fin array clearing, and premium Arctic MX-4 thermal compound application.',
    partsUsed: 'Arctic MX-4 High-Density Thermal Paste'
  }
};

export default function ServiceEstimatorWidget() {
  const router = useRouter();
  const [deviceType, setDeviceType] = useState('Laptop');
  const [brand, setBrand] = useState('Dell');
  const [issue, setIssue] = useState('screen');

  const currentService = SERVICE_DETAILS[issue] || { 
    serviceName: 'Full Comprehensive Hardware Diagnosis',
    time: 'Same Day', 
    warranty: 'Official Written Warranty',
    scope: 'Bench-level electrical analysis, thermal camera scan, and component audit.',
    partsUsed: '100% Genuine OEM Spares'
  };

  const handleBookNow = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/book-repair?deviceType=${encodeURIComponent(deviceType)}&brand=${encodeURIComponent(brand)}&issue=${encodeURIComponent(issue)}`);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-amber-200 p-6 sm:p-7 relative overflow-hidden">
      {/* Top Header */}
      <div className="flex items-center gap-3 mb-5 pb-4 border-b border-amber-100">
        <div className="w-10 h-10 rounded-xl bg-amber-400 text-stone-950 flex items-center justify-center font-bold shadow-md shadow-amber-500/25">
          <Wrench className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-black text-stone-900 tracking-tight">Quick Service Booking</h3>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              Free 15-Min Audit
            </span>
          </div>
          <p className="text-xs text-stone-500">Select your system &amp; reported issue to schedule certified service</p>
        </div>
      </div>

      <form onSubmit={handleBookNow} className="space-y-4">
        {/* Device & Brand Row */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
              System Type
            </label>
            <select
              value={deviceType}
              onChange={(e) => setDeviceType(e.target.value)}
              className="w-full text-xs sm:text-sm font-semibold bg-[#fffbeb] border border-amber-200 text-stone-800 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition"
            >
              <option value="Laptop">Windows Laptop</option>
              <option value="MacBook">Apple MacBook / Pro</option>
              <option value="Desktop">Desktop PC</option>
              <option value="All-in-One">All-in-One PC</option>
              <option value="Workstation">Dedicated Workstation</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
              Brand
            </label>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full text-xs sm:text-sm font-semibold bg-[#fffbeb] border border-amber-200 text-stone-800 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition"
            >
              <option value="Dell">Dell</option>
              <option value="HP">HP</option>
              <option value="Lenovo">Lenovo (ThinkPad/IdeaPad)</option>
              <option value="Apple">Apple</option>
              <option value="ASUS">ASUS (ROG / ZenBook)</option>
              <option value="Acer">Acer</option>
              <option value="Toshiba">Toshiba</option>
              <option value="Custom">Custom Assembled</option>
            </select>
          </div>
        </div>

        {/* Issue / Service Dropdown */}
        <div>
          <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
            Service Required / Issue
          </label>
          <select
            value={issue}
            onChange={(e) => setIssue(e.target.value)}
            className="w-full text-xs sm:text-sm font-semibold bg-[#fffbeb] border border-amber-200 text-stone-800 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition"
          >
            <option value="screen">Broken / Flickering Screen / Lines on Display</option>
            <option value="chip-level">No Power / Dead Motherboard / Charging Light Off</option>
            <option value="battery">Battery Not Charging / Drains Fast / DC Jack</option>
            <option value="liquid">Liquid / Coffee / Water Spill Cleanup</option>
            <option value="ssd-upgrade">Slow Performance / SSD &amp; RAM Speed Upgrade</option>
            <option value="hinge">Broken Hinge / Loose Body Cover / Panel Crack</option>
            <option value="overheating">Overheating / Fan Noise / Sudden Thermal Shutdown</option>
          </select>
        </div>

        {/* Service Scope Card (NO COSTS - Pure Service Details) */}
        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-amber-900 uppercase tracking-wider">
              Service Scope &amp; Details
            </span>
            <div className="flex items-center gap-1 text-[11px] font-bold text-stone-700 bg-white px-2 py-0.5 rounded-md border border-amber-200 shadow-2xs">
              <Clock className="w-3.5 h-3.5 text-amber-700" />
              <span>Turnaround: {currentService.time}</span>
            </div>
          </div>

          <h4 className="text-xs sm:text-sm font-bold text-stone-900 leading-snug">
            {currentService.serviceName}
          </h4>

          <p className="text-xs text-stone-600 leading-relaxed">
            {currentService.scope}
          </p>

          <div className="pt-2 border-t border-amber-200/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-stone-700">
            <span className="flex items-center gap-1.5 text-emerald-700 font-bold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              {currentService.warranty}
            </span>
            <span className="text-stone-500">
              {currentService.partsUsed}
            </span>
          </div>
        </div>

        {/* Guarantees */}
        <div className="flex items-center justify-between text-[11px] text-stone-600 px-1">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-700 shrink-0" />
            No-Fix, No-Fee Guarantee
          </span>
          <span className="text-stone-400">•</span>
          <span>Walk-in or Doorstep Pickup</span>
        </div>

        {/* Submit CTA */}
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-stone-950 font-extrabold text-xs sm:text-sm rounded-xl shadow-lg shadow-amber-500/25 transition"
        >
          Book This Service / Free Diagnostics
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
