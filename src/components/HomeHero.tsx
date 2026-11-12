import React from 'react';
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
  Layers,
  Laptop
} from 'lucide-react';
import ServiceEstimatorWidget from './ServiceEstimatorWidget';

export default function HomeHero() {
  const serviceBadges = [
    'Motherboard BGA Repair',
    'Original Screen Replacement',
    'Liquid Spill Ultrasonic Care',
    'Gen4 NVMe SSD Upgrades',
    'Battery & DC Power Jacks',
    'Hinge & Body Fabrication'
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/50 py-12 lg:py-16 border-b border-slate-200">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#2563eb_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Headlines & Value Propositions (7 Cols) */}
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

            {/* Service Highlights Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {serviceBadges.map((badge, idx) => (
                <span 
                  key={idx}
                  className="text-[11px] font-bold text-slate-700 bg-white border border-slate-200/90 shadow-2xs px-3 py-1 rounded-lg flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  {badge}
                </span>
              ))}
            </div>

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
              <Link
                href="/pc-builder"
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs sm:text-sm rounded-xl border border-slate-300 shadow-xs hover:border-blue-300 transition"
              >
                <Cpu className="w-4 h-4 text-blue-600" />
                Custom PC Configurator
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 text-xs sm:text-sm font-bold text-slate-600 hover:text-blue-600 transition"
              >
                <Wrench className="w-4 h-4 text-slate-400" />
                View All Services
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

          {/* Right Column: Quick Service Booking & Diagnostic Dispatch (5 Cols) */}
          <div className="lg:col-span-5">
            <ServiceEstimatorWidget />
          </div>
        </div>
      </div>
    </section>
  );
}
