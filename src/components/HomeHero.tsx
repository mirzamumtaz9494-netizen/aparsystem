"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Cpu,
  Wrench,
  CheckCircle2,
  Star,
  ArrowRight,
  Truck,
  Sparkles,
  Play,
  ChevronLeft,
  ChevronRight,
  Laptop,
  Layers,
  Video,
  ImageIcon,
  Maximize2,
  Monitor,
  Flame,
  X,
} from "lucide-react";

interface BannerSlide {
  id: string;
  type: "image" | "video";
  tabLabel: string;
  badge: string;
  title: string;
  highlight: string;
  subtitle: string;
  bgMedia: string;
  points: string[];
  primaryBtnText: string;
  primaryBtnHref: string;
  secondaryBtnText: string;
  secondaryBtnHref: string;
}

// 100% Free-to-use, royalty-free high-definition repair slides (Unsplash / Open License)
const BANNER_SLIDES: BannerSlide[] = [
  {
    id: "slide-1",
    type: "image",
    tabLabel: "01. BGA Chip-Level Repair",
    badge: "ISO 9001:2015 ACCREDITED • ADVANCED BGA CHIP-LEVEL LAB",
    title: "Master Chip-Level Laptop & Desktop",
    highlight: "Motherboard Repair.",
    subtitle:
      "Silicon BGA micro-soldering, short-circuit trace restoration, charging IC replacement, and dead motherboard revival backed by a 90-day written warranty.",
    bgMedia: "/images/hero/slide1.png",
    points: [
      "Free 15-Minute Bench Diagnosis",
      "Infrared BGA Micro-Soldering Rework",
      "Thermal Camera Short-Circuit Isolation",
      "90-Day Written Hardware Warranty",
    ],
    primaryBtnText: "Book Diagnostic Inspection",
    primaryBtnHref: "/book-repair?issue=chip-level",
    secondaryBtnText: "Explore Chip-Level Services",
    secondaryBtnHref: "/services",
  },
  {
    id: "slide-2",
    type: "video",
    tabLabel: "02. Service Lab in Motion (Video)",
    badge: "LIVE WORKFLOW DEMONSTRATION • REAL-TIME BENCH SERVICE",
    title: "Watch Our Silicon-Level Service Lab",
    highlight: "in Active Motion.",
    subtitle:
      "From microscopic thermal short-circuit detection to ultrasonic chemical decontamination and component rework — see our certified technicians in real-time.",
    bgMedia:
      "https://www.youtube-nocookie.com/embed/fD3_P_qVb4I?autoplay=1&mute=1&loop=1&playlist=fD3_P_qVb4I&controls=0&showinfo=0&rel=0&modestbranding=1&enablejsapi=1",
    points: [
      "Real-Time Micro-Soldering",
      "Ultrasonic Chemical Decontamination",
      "Thermal Camera Fault Isolation",
      "24-Hour Stress Testing Certification",
    ],
    primaryBtnText: "Schedule Doorstep Pickup",
    primaryBtnHref: "/book-repair",
    secondaryBtnText: "Explore All 15+ Services",
    secondaryBtnHref: "/services",
  },
  {
    id: "slide-3",
    type: "image",
    tabLabel: "03. Screen & Hinge Fabrication",
    badge: "OEM CERTIFIED SPARES • ZERO DEAD-PIXEL GUARANTEE",
    title: "Original Screen Replacement & Precision",
    highlight: "Hinge Body Fabrication.",
    subtitle:
      "Factory-sealed FHD, 2K, 4K, and 144Hz IPS display panels installed in under 45 minutes. Reinforced brass threaded nut grafting to restore cracked laptop hinges without full shell replacement.",
    bgMedia:
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=1920&auto=format&fit=crop&q=85",
    points: [
      "45-Minute Same-Day Screen Swaps",
      "100% Factory OEM Display Panels",
      "Reinforced Brass Hinge Anchoring",
      "Grade-A Certified Battery Packs",
    ],
    primaryBtnText: "Book Screen or Hinge Service",
    primaryBtnHref: "/book-repair?issue=screen",
    secondaryBtnText: "View All Laptop Repairs",
    secondaryBtnHref: "/services",
  },
  {
    id: "slide-4",
    type: "image",
    tabLabel: "04. Desktop & Thermal Overhaul",
    badge: "THERMAL LAB • DESKTOP & WORKSTATION HARDWARE SERVICE",
    title: "Desktop Hardware Diagnostics, Thermal Overhaul &",
    highlight: "Power Rail Servicing.",
    subtitle:
      "Eliminate thermal throttling and random shutdowns. Arctic MX-4 compound reapplication, deep fan ultrasonic de-dusting, power supply voltage testing, and PCIe diagnostic audits.",
    bgMedia:
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=1920&auto=format&fit=crop&q=85",
    points: [
      "Overheating & Fan Noise Elimination",
      "Arctic MX-4 High-Density Paste Application",
      "SMPS Power Supply & Rail Diagnostics",
      "Corporate Fleet Preventative Maintenance",
    ],
    primaryBtnText: "Schedule Desktop Diagnostic",
    primaryBtnHref: "/book-repair?deviceType=Desktop",
    secondaryBtnText: "Corporate AMC Inquiries",
    secondaryBtnHref: "/amc",
  },
];

export default function HomeHero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  // Auto-play timer (slides advance every 7.5 seconds)
  useEffect(() => {
    if (isPaused || videoModalOpen) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 7500);
    return () => clearInterval(interval);
  }, [isPaused, videoModalOpen]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % BANNER_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length,
    );
  };

  const goToSlide = (idx: number) => {
    setCurrentSlide(idx);
  };

  const slide = BANNER_SLIDES[currentSlide];

  return (
    <section
      className="relative w-full h-[620px] sm:h-[660px] lg:h-[700px] overflow-hidden bg-stone-950 text-white select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ================= BACKGROUND MEDIA LAYER ================= */}
      <div className="absolute inset-0 w-full h-full">
        {BANNER_SLIDES.map((s, index) => {
          const isActive = index === currentSlide;

          if (s.type === "video") {
            return (
              <div
                key={s.id}
                className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
                  isActive
                    ? "opacity-100 z-10"
                    : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                {/* 100% Full-Width Responsive Video Background */}
                <div className="relative w-full h-full overflow-hidden">
                  <iframe
                    className="absolute top-1/2 left-1/2 w-[180%] h-[180%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                    src={s.bgMedia}
                    title="Apar System Service Lab Video Tour"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                  {/* High-Tech Warm Charcoal Gradient Overlay for perfect typography contrast */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#1c1310] via-[#1c1310]/85 to-[#1c1310]/45"></div>
                  <div className="absolute inset-0 bg-stone-950/35"></div>
                </div>
              </div>
            );
          }

          return (
            <div
              key={s.id}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
                isActive
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.bgMedia}
                alt={s.title}
                className="w-full h-full object-cover transform scale-105 transition-transform duration-10000 ease-out"
              />
              {/* High-Contrast Warm Charcoal Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#1c1310] via-[#1c1310]/85 to-[#1c1310]/45"></div>
              <div className="absolute inset-0 bg-stone-950/25"></div>
            </div>
          );
        })}
      </div>

      {/* ================= FOREGROUND BANNER CONTENT LAYER ================= */}
      <div className="relative z-20 w-full h-full flex flex-col justify-between py-8 sm:py-12">
        {/* Top Status Pill */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-900/80 backdrop-blur-md border border-amber-400/40 text-amber-300 text-xs font-bold tracking-wide shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{slide.badge}</span>
          </div>
        </div>

        {/* Center Main Headline & Information */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
          <div className="max-w-3xl space-y-5">
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-black text-white tracking-tight leading-[1.12] drop-shadow-lg">
              {slide.title}{" "}
              <span className="text-amber-400 drop-shadow-md">
                {slide.highlight}
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-stone-200 leading-relaxed max-w-2xl font-normal drop-shadow-sm">
              {slide.subtitle}
            </p>

            {/* Feature Bullets */}
            <div className="grid grid-cols-2 gap-3 pt-1 max-w-xl">
              {slide.points.map((pt, pIdx) => (
                <div
                  key={pIdx}
                  className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-stone-100 drop-shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <Link
                href={slide.primaryBtnHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-stone-950 font-extrabold text-xs sm:text-sm rounded-xl shadow-xl shadow-amber-500/30 transition transform hover:-translate-y-0.5"
              >
                {slide.primaryBtnText}
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href={slide.secondaryBtnHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-white/10 hover:bg-white/20 active:bg-white/30 text-white font-bold text-xs sm:text-sm rounded-xl border border-white/30 backdrop-blur-md transition"
              >
                {slide.secondaryBtnText}
              </Link>

              {slide.type === "video" ? (
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold text-amber-300 hover:text-amber-200 bg-stone-900/60 border border-amber-400/40 rounded-xl backdrop-blur-md transition"
                >
                  <Maximize2 className="w-4 h-4" />
                  Fullscreen Video & Audio
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => goToSlide(1)}
                  className="inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold text-amber-300 hover:text-white transition"
                >
                  <Play className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  Watch Video Slide
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar: Tab Switcher & Trust Metrics */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/15 pt-4">
            {/* Slide Category Buttons (4 free-to-use repair tabs) */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto scrollbar-none pb-1">
              {BANNER_SLIDES.map((s, index) => (
                <button
                  key={s.id}
                  onClick={() => goToSlide(index)}
                  className={`text-xs font-bold px-3.5 py-2 rounded-xl transition flex items-center gap-2 whitespace-nowrap ${
                    index === currentSlide
                      ? "bg-amber-400 text-stone-950 shadow-md"
                      : "bg-white/10 text-stone-200 hover:bg-white/20 hover:text-white backdrop-blur-xs"
                  }`}
                >
                  {s.type === "video" ? (
                    <Video className={`w-3.5 h-3.5 ${index === currentSlide ? "text-stone-950" : "text-amber-300"}`} />
                  ) : (
                    <ImageIcon className={`w-3.5 h-3.5 ${index === currentSlide ? "text-stone-950" : "text-amber-300"}`} />
                  )}
                  {s.tabLabel}
                </button>
              ))}
            </div>

            {/* Trust Metrics Strip */}
            <div className="flex items-center gap-5 text-xs text-stone-300">
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-white">4.9/5.0</span>
                <span className="text-stone-400 hidden sm:inline">
                  (1,240+ Reviews)
                </span>
              </div>
              <span className="text-white/20 hidden sm:inline">|</span>
              <span className="flex items-center gap-1 text-stone-300">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> 12,000+
                Repaired
              </span>
              <span className="text-white/20 hidden sm:inline">|</span>
              <span className="flex items-center gap-1 text-stone-300">
                <Truck className="w-3.5 h-3.5 text-amber-400" /> Same-Day
                Dispatch
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ================= FULL-WIDTH SLIDER ARROWS ================= */}
      <button
        onClick={prevSlide}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-stone-900/70 hover:bg-amber-400 text-white hover:text-stone-950 border border-white/20 backdrop-blur-md transition shadow-2xl group"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-stone-900/70 hover:bg-amber-400 text-white hover:text-stone-950 border border-white/20 backdrop-blur-md transition shadow-2xl group"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition" />
      </button>

      {/* ================= SLIDER PROGRESS DOTS ================= */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {BANNER_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToSlide(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentSlide === idx
                ? "w-8 bg-amber-400"
                : "w-2 bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* ================= VIDEO MODAL POPUP ================= */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-stone-700 rounded-3xl overflow-hidden max-w-4xl w-full shadow-2xl relative">
            <div className="flex items-center justify-between p-4 px-6 border-b border-stone-800 bg-stone-950">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-400 animate-pulse"></span>
                <h3 className="text-sm font-bold text-white">
                  Inside Apar System BGA Chip-Level Lab & Assembly Station
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="text-stone-400 hover:text-white p-1 rounded-lg hover:bg-stone-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-video bg-black">
              <iframe
                className="w-full h-full"
                src="https://www.youtube-nocookie.com/embed/fD3_P_qVb4I?autoplay=1&rel=0&modestbranding=1"
                title="Apar System Laptop and Desktop Repair Service"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            <div className="p-4 px-6 bg-stone-950 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>
                  Zero diagnostic fees if unrepairable • 90-Day Written Warranty
                </span>
              </div>
              <Link
                href="/book-repair"
                onClick={() => setVideoModalOpen(false)}
                className="px-4 py-2 bg-amber-400 hover:bg-amber-500 text-stone-950 font-extrabold rounded-xl transition"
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
