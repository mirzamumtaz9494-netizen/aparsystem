'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calculator, ArrowRight, ShieldCheck, Clock, Check } from 'lucide-react';

interface EstimateMap {
  [key: string]: { price: string; time: string; note: string };
}

const ESTIMATES: EstimateMap = {
  'screen': { price: '₹2,499', time: '45 - 90 mins', note: 'Original OEM display with 90-day zero-pixel warranty' },
  'battery': { price: '₹1,899', time: '30 mins', note: 'Grade-A tested battery with 6 to 12 months replacement warranty' },
  'chip-level': { price: '₹2,200', time: '24 - 48 hours', note: 'Micro-soldering, short-circuit clearing, MOSFET / charging IC rework' },
  'liquid': { price: '₹1,500', time: '24 hours', note: 'Ultrasonic chemical bath to stop galvanic trace corrosion' },
  'ssd-upgrade': { price: '₹2,100', time: '60 mins', note: 'Includes 500GB/1TB NVMe Gen4 SSD + full OS cloning without data loss' },
  'hinge': { price: '₹1,200', time: '2 - 4 hours', note: 'Fabrication and brass insert nut reinforcement without full shell replacement' },
  'overheating': { price: '₹699', time: '45 mins', note: 'Internal fan deep cleaning + premium Arctic MX-4 thermal paste re-application' }
};

export default function ServiceEstimatorWidget() {
  const router = useRouter();
  const [deviceType, setDeviceType] = useState('Laptop');
  const [brand, setBrand] = useState('Dell');
  const [issue, setIssue] = useState('screen');

  const currentEstimate = ESTIMATES[issue] || { price: '₹999', time: 'Same Day', note: 'Standard diagnostic & hardware audit' };

  const handleBookNow = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/book-repair?deviceType=${encodeURIComponent(deviceType)}&brand=${encodeURIComponent(brand)}&issue=${encodeURIComponent(issue)}`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-6 sm:p-7 relative overflow-hidden">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
          <Calculator className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900">Instant Repair Cost Estimator</h3>
          <p className="text-xs text-slate-500">Transparent pricing • No hidden service charges</p>
        </div>
      </div>

      <form onSubmit={handleBookNow} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Device
            </label>
            <select
              value={deviceType}
              onChange={(e) => setDeviceType(e.target.value)}
              className="w-full text-sm font-semibold bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
            >
              <option value="Laptop">Windows Laptop</option>
              <option value="MacBook">Apple MacBook / Air / Pro</option>
              <option value="Desktop">Desktop PC</option>
              <option value="All-in-One">All-in-One PC</option>
              <option value="Workstation">Custom Workstation</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Brand
            </label>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full text-sm font-semibold bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
            >
              <option value="Dell">Dell</option>
              <option value="HP">HP</option>
              <option value="Lenovo">Lenovo (ThinkPad/IdeaPad)</option>
              <option value="Apple">Apple</option>
              <option value="ASUS">ASUS (ROG / ZenBook)</option>
              <option value="Acer">Acer</option>
              <option value="MSI">MSI</option>
              <option value="Custom">Custom Assembled</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Reported Issue
          </label>
          <select
            value={issue}
            onChange={(e) => setIssue(e.target.value)}
            className="w-full text-sm font-semibold bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
          >
            <option value="screen">Broken / Flickering Screen / Lines</option>
            <option value="chip-level">No Power / Dead Motherboard / Charging Light Off</option>
            <option value="battery">Battery Not Charging / Drains Fast</option>
            <option value="liquid">Liquid / Coffee / Water Spill</option>
            <option value="ssd-upgrade">Slow Speed / SSD & RAM Speed Upgrade</option>
            <option value="hinge">Broken Hinge / Loose Body Cover</option>
            <option value="overheating">Overheating / Fan Noise / Sudden Shutdown</option>
          </select>
        </div>

        {/* Calculated Output Card */}
        <div className="bg-blue-50/60 rounded-xl p-4 border border-blue-100 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Estimated Cost</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-blue-600">Starting {currentEstimate.price}</span>
              <span className="text-xs text-slate-400 font-medium">+ GST</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-600 mt-0.5">
              <Clock className="w-3.5 h-3.5 text-blue-500" />
              <span>Est. Time: <strong className="text-slate-800">{currentEstimate.time}</strong></span>
            </div>
          </div>

          <div className="text-right hidden sm:block">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100/80 px-2.5 py-1 rounded-full border border-emerald-200">
              <Check className="w-3 h-3" /> Free Diagnosis
            </span>
          </div>
        </div>

        <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          {currentEstimate.note}
        </p>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-sm rounded-xl shadow-md shadow-blue-500/25 transition"
        >
          Book Repair or Doorstep Pickup
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
