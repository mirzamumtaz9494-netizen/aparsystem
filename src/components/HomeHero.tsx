'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Cpu, 
  Wrench, 
  CheckCircle2, 
  Star, 
  ArrowRight,
  Truck,
  Sparkles,
  Award,
  Play,
  X,
  Laptop,
  Maximize2,
  Clock,
  Layers
} from 'lucide-react';

export default function HomeHero() {
  const [activeMediaTab, setActiveMediaTab] = useState<'chip' | 'screen' | 'pc'>('chip');
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const mediaSlides = {
    chip: {
      type: 'image',
      title: 'Motherboard Chip-Level Micro-Soldering',
      subtitle: 'Silicon-level trace restoration, BGA rework & short-circuit clearing',
      image: 'https://images.unsplash.com/photo-1597733336794-12d05021d510?w=1200&auto=format&fit=crop&q=80',
      badge: 'BGA Station Active',
      stat: '90-Day Written Warranty'
    },
    screen: {
      type: 'image',
      title: 'Factory Original Display Panel Replacement',
      subtitle: 'Zero dead-pixel guarantee with precision bezel re-fitting',
      image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=1200&auto=format&fit=crop&q=80',
      badge: '45-Minute Express Turnaround',
      stat: '100% Factory OEM Panels'
    },
    pc: {
      type: 'image',
      title: 'High-Performance Custom Workstation Assembly',
      subtitle: 'Liquid-cooled rigs, laser cable routing & 24hr stress testing',
      image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=1200&auto=format&fit=crop&q=80',
      badge: 'Custom Rig Lab',
      stat: '3-Year Onsite Warranty'
    }
  };

  const currentMedia = mediaSlides[activeMediaTab];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/50 py-12 lg:py-16 border-b border-slate-200">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#2563eb_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Headlines & Value Propositions (6.5 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>OFFICIAL IT HARDWARE & CERTIFIED SERVICE HUB</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Certified <span className="text-blue-600">Laptop & Desktop</span> Sales, Custom Builds & Master Chip Repair.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Official sales of high-performance corporate laptops, custom workstations, and certified refurbished systems — paired with a master-level BGA chip repair lab backed by written warranty.
            </p>

            {/* Trust Points */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Free 15-Minute Diagnosis</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Silicon BGA Chip Specialists</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% Genuine OEM Spares</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Doorstep Pickup & Delivery</span>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-blue-500/25 transition"
              >
                <Laptop className="w-4 h-4" />
                Browse Systems & Laptops
                <ArrowRight className="w-4 h-4" />
              </Link>
              
              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition group"
              >
                <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center group-hover:scale-110 transition">
                  <Play className="w-3 h-3 fill-white ml-0.5" />
                </span>
                Watch Service Lab Video
              </button>

              <Link
                href="/book-repair"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 text-xs sm:text-sm font-bold text-slate-700 hover:text-blue-600 transition"
              >
                <Wrench className="w-4 h-4 text-slate-400" />
                Book Service
              </Link>
            </div>

            {/* Social Proof & Trust Badges */}
            <div className="pt-4 border-t border-slate-200/80 flex items-center gap-6 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-bold text-slate-900">4.9 / 5.0</span>
                <span className="text-xs text-slate-500">(1,240+ Google Reviews)</span>
              </div>

              <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-600" /> 12,000+ Repaired
                </span>
                <span className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-blue-600" /> Same-Day Dispatch
                </span>
                <span className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-emerald-600" /> ISO Certified
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Media & Video Showcase (5.5 Cols) */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-3 sm:p-4">
              {/* Media Tab Switcher */}
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-2xl mb-3">
                <button
                  type="button"
                  onClick={() => setActiveMediaTab('chip')}
                  className={`flex-1 text-[11px] font-bold py-2 px-2 rounded-xl transition text-center flex items-center justify-center gap-1.5 ${
                    activeMediaTab === 'chip'
                      ? 'bg-white text-blue-600 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Cpu className="w-3.5 h-3.5" />
                  Chip-Level Lab
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMediaTab('screen')}
                  className={`flex-1 text-[11px] font-bold py-2 px-2 rounded-xl transition text-center flex items-center justify-center gap-1.5 ${
                    activeMediaTab === 'screen'
                      ? 'bg-white text-blue-600 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Laptop className="w-3.5 h-3.5" />
                  Laptop Repair
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMediaTab('pc')}
                  className={`flex-1 text-[11px] font-bold py-2 px-2 rounded-xl transition text-center flex items-center justify-center gap-1.5 ${
                    activeMediaTab === 'pc'
                      ? 'bg-white text-blue-600 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  Custom PC Build
                </button>
              </div>

              {/* Main Media Visual Frame */}
              <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-4/3 group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentMedia.image}
                  alt={currentMedia.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>

                {/* Floating Live Badge Top Left */}
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-white bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 shadow-md">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    {currentMedia.badge}
                  </span>
                </div>

                {/* Center Video Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setVideoModalOpen(true)}
                    className="w-16 h-16 rounded-full bg-blue-600/90 hover:bg-blue-600 text-white flex items-center justify-center shadow-2xl shadow-blue-500/50 backdrop-blur-xs hover:scale-110 active:scale-95 transition group"
                    aria-label="Play Video"
                  >
                    <Play className="w-7 h-7 fill-white ml-1 text-white" />
                  </button>
                </div>

                {/* Bottom Media Description Overlay */}
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h3 className="text-sm sm:text-base font-bold leading-tight drop-shadow-md">
                    {currentMedia.title}
                  </h3>
                  <p className="text-[11px] text-slate-200 mt-1 line-clamp-1 drop-shadow-xs">
                    {currentMedia.subtitle}
                  </p>
                  <div className="mt-2 flex items-center justify-between text-[10px] text-emerald-300 font-semibold border-t border-white/20 pt-1.5">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {currentMedia.stat}
                    </span>
                    <button
                      type="button"
                      onClick={() => setVideoModalOpen(true)}
                      className="underline hover:text-white flex items-center gap-1"
                    >
                      Watch Lab Tour (1:15) <Maximize2 className="w-2.5 h-2.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick Action Footer under Media */}
              <div className="mt-3 p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider block">
                    Certified Technical Workstation
                  </span>
                  <p className="text-xs font-semibold text-slate-800">
                    Walk in for free 15-min bench diagnosis or request doorstep pickup.
                  </p>
                </div>

                <Link
                  href="/book-repair"
                  className="inline-flex items-center gap-1 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 px-3.5 py-2 rounded-xl shadow-xs transition shrink-0"
                >
                  Book Service <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal Popup */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden max-w-3xl w-full shadow-2xl relative">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 px-6 border-b border-slate-800 bg-slate-950">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                <h3 className="text-sm font-bold text-white">
                  Inside Apar System BGA Chip-Level Lab & Assembly Station
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Container */}
            <div className="relative aspect-video bg-black">
              <iframe
                className="w-full h-full"
                src="https://www.youtube-nocookie.com/embed/fD3_P_qVb4I?autoplay=1&mute=1&rel=0&modestbranding=1"
                title="Apar System Laptop and Desktop Repair Service"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            {/* Modal Footer */}
            <div className="p-4 px-6 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Zero diagnostic fees if unrepairable • 90-Day Written Warranty</span>
              </div>
              <Link
                href="/book-repair"
                onClick={() => setVideoModalOpen(false)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition"
              >
                Book Your Device Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
