import React from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Cpu, 
  Wrench, 
  CheckCircle, 
  Star, 
  ArrowRight,
  Truck,
  Sparkles
} from 'lucide-react';
import ServiceEstimatorWidget from './ServiceEstimatorWidget';

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/50 py-12 lg:py-16 border-b border-slate-200">
      {/* Subtle background tech pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#2563eb_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Value Proposition & Headlines */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>OFFICIAL IT HARDWARE & CERTIFIED SERVICE HUB</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Enterprise-Grade <span className="text-blue-600">Laptop & Desktop</span> Sales and Master Chip Repair.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Whether you need high-spec corporate laptops, custom workstations, or rapid chip-level motherboard restoration, Apar System delivers certified precision, OEM spares, and up to 1-year written warranty.
            </p>

            {/* Feature Bullets */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Free 15-Minute Diagnosis</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>BGA Motherboard Specialists</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% Genuine OEM Spares</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Doorstep Pickup & Delivery</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-500/25 transition"
              >
                Browse Systems & Laptops
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/pc-builder"
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm rounded-xl border border-slate-300 shadow-xs hover:border-blue-300 transition"
              >
                <Cpu className="w-4 h-4 text-blue-600" />
                Custom PC Configurator
              </Link>
            </div>

            {/* Social Proof & Metrics */}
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
              </div>
            </div>
          </div>

          {/* Right Column: Embedded Interactive Service Calculator Widget */}
          <div className="lg:col-span-5">
            <ServiceEstimatorWidget />
          </div>
        </div>
      </div>
    </section>
  );
}
