'use client';

import React, { useState, useEffect } from 'react';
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
  Pause,
  ChevronLeft, 
  ChevronRight, 
  Laptop, 
  Layers, 
  Video, 
  Image as ImageIcon 
} from 'lucide-react';

interface Slide {
  id: string;
  type: 'image' | 'video';
  title: string;
  subtitle: string;
  mediaSrc: string; // Image URL or Video Embed URL
  badge: string;
  stat: string;
  category: string;
}

const SLIDES: Slide[] = [
  {
    id: 'slide-1',
    type: 'image',
    category: 'Hardware Repair',
    title: 'Motherboard BGA & Silicon Chip-Level Lab',
    subtitle: 'Microscopic trace restoration, thermal camera short-circuit isolation & IC rework.',
    mediaSrc: 'https://images.unsplash.com/photo-1597733336794-12d05021d510?w=1200&auto=format&fit=crop&q=80',
    badge: 'Station #1: Micro-Soldering Active',
    stat: '90-Day Written Warranty'
  },
  {
    id: 'slide-2',
    type: 'video',
    category: 'Service Video',
    title: 'Inside Apar System Service Lab & Rework',
    subtitle: 'Watch our certified technicians diagnose dead motherboards & ultrasonic clean in real time.',
    mediaSrc: 'https://www.youtube-nocookie.com/embed/fD3_P_qVb4I?rel=0&modestbranding=1&enablejsapi=1',
    badge: 'Video Tour: Diagnostic in Action',
    stat: 'Free 15-Minute Bench Diagnosis'
  },
  {
    id: 'slide-3',
    type: 'image',
    category: 'Custom Desktops',
    title: 'High-Performance Custom PC Assembly',
    subtitle: 'Precision laser cable routing, AIO liquid cooling & 24hr stress-tested gaming & AI rigs.',
    mediaSrc: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=1200&auto=format&fit=crop&q=80',
    badge: 'Custom Rig Configurator Lab',
    stat: '3-Year Comprehensive Warranty'
  }
];

export default function HomeHero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);

  // Auto-advance slides every 6 seconds unless user paused or watching video
  useEffect(() => {
    if (!autoPlay || isPlayingVideo) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [autoPlay, isPlayingVideo]);

  const nextSlide = () => {
    setIsPlayingVideo(false);
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setIsPlayingVideo(false);
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const goToSlide = (idx: number) => {
    setIsPlayingVideo(false);
    setCurrentSlide(idx);
  };

  const active = SLIDES[currentSlide];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/50 py-12 lg:py-16 border-b border-slate-200">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#2563eb_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Headlines & Value Propositions (6.5 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Top Badge */}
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

            {/* Trust Points Checklist */}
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
                onClick={() => {
                  goToSlide(1); // Jump to video slide
                  setIsPlayingVideo(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition group"
              >
                <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center group-hover:scale-110 transition">
                  <Play className="w-3 h-3 fill-white ml-0.5" />
                </span>
                Watch Service Video (Slide 2)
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

          {/* Right Column: Interactive Image & Video Slider (5.5 Cols) */}
          <div 
            className="lg:col-span-5"
            onMouseEnter={() => setAutoPlay(false)}
            onMouseLeave={() => setAutoPlay(true)}
          >
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-3 sm:p-4 relative">
              {/* Top Slider Navigation Header */}
              <div className="flex items-center justify-between pb-3 px-1 border-b border-slate-100 mb-3">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md flex items-center gap-1 ${
                    active.type === 'video'
                      ? 'bg-red-50 text-red-600 border border-red-200'
                      : 'bg-blue-50 text-blue-700 border border-blue-200'
                  }`}>
                    {active.type === 'video' ? (
                      <Video className="w-3 h-3 text-red-500" />
                    ) : (
                      <ImageIcon className="w-3 h-3 text-blue-600" />
                    )}
                    {active.type === 'video' ? 'Slide 2: Live Video' : `Slide ${currentSlide + 1}: Certified Photo`}
                  </span>
                  <span className="text-xs font-bold text-slate-800 hidden sm:inline">
                    {active.category}
                  </span>
                </div>

                {/* Left/Right Controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prevSlide}
                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                    aria-label="Previous Slide"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                    aria-label="Next Slide"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Slider Viewport Frame */}
              <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-4/3 group">
                {active.type === 'image' ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={active.mediaSrc}
                      alt={active.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"></div>

                    {/* Floating Live Badge */}
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-white bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 shadow-md">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        {active.badge}
                      </span>
                    </div>

                    {/* Image Caption Overlay */}
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <h3 className="text-sm sm:text-base font-bold leading-tight drop-shadow-md">
                        {active.title}
                      </h3>
                      <p className="text-[11px] text-slate-200 mt-1 line-clamp-1 drop-shadow-xs">
                        {active.subtitle}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-[10px] text-emerald-300 font-semibold border-t border-white/20 pt-1.5">
                        <span className="flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          {active.stat}
                        </span>
                        <button
                          type="button"
                          onClick={() => goToSlide(1)}
                          className="underline hover:text-white flex items-center gap-1 text-[11px]"
                        >
                          Next: Watch Video Slide <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  /* Slide 2: Video Player Slide */
                  <div className="w-full h-full relative bg-black flex items-center justify-center">
                    <iframe
                      className="w-full h-full"
                      src={active.mediaSrc}
                      title="Apar System Service Lab Video Tour"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>

                    {/* Floating Video Badge */}
                    <div className="absolute top-3 left-3 pointer-events-none">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-white bg-red-600/90 backdrop-blur-md px-3 py-1 rounded-full shadow-md">
                        <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                        {active.badge}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Slider Dots Indicator */}
              <div className="flex items-center justify-center gap-2 mt-3 pt-1">
                {SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentSlide === idx
                        ? 'w-7 bg-blue-600'
                        : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Quick Action Footer under Slider */}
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
    </section>
  );
}
