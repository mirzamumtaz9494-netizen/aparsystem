import React from 'react';
import Link from 'next/link';
import { Phone, MessageCircle, ArrowRight, ShieldCheck, Laptop, CheckCircle2, Clock, Wrench } from 'lucide-react';
import HomeHero from '@/components/HomeHero';
import TrustBadges from '@/components/TrustBadges';
import ServiceEstimatorWidget from '@/components/ServiceEstimatorWidget';
import ServicesGrid from '@/components/ServicesGrid';
import FeaturedProducts from '@/components/FeaturedProducts';
import AMCShowcase from '@/components/AMCShowcase';
import Testimonials from '@/components/Testimonials';
import { db } from '@/lib/db';

export default function HomePage() {
  const products = db.getProducts();

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero with Interactive Imagery, Video Showcase & Floating Badges */}
      <HomeHero />

      {/* 2. Interactive Service Intake & Diagnostic Scheduling (No Cost Mentioned) */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                Frictionless Service Intake
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Select Your Device & Issue for Free 15-Minute Diagnosis
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Choose your brand and reported hardware fault to view technical service scope, turnaround times, and reserve a bench slot or doorstep pickup.
              </p>

              <div className="space-y-2.5 pt-2 text-xs font-semibold text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Free 15-Minute Bench Diagnosis (No-Fix, No-Fee)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>100% Genuine OEM Spares with Official Warranty</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Doorstep Insured Courier Pickup Across the City</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Live 6-Stage Repair Ticket Status Tracker</span>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <Link
                  href="/track-ticket"
                  className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700 underline"
                >
                  Already have a ticket? Track Status <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Widget Column */}
            <div className="lg:col-span-7">
              <ServiceEstimatorWidget />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Trust Badges & 4 Key Pillars */}
      <TrustBadges />

      {/* 4. Core Laptop & Desktop Repair Services */}
      <ServicesGrid />

      {/* 5. Hardware Sales & Certified Refurbished Catalog */}
      <FeaturedProducts products={products} />

      {/* 6. Custom PC Configurator Showcase Banner */}
      <section className="py-14 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest bg-white/20 text-white px-3 py-1 rounded-full backdrop-blur-xs">
              Apar Custom Rig Configurator
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Build Your Dream Gaming PC or 4K AI Workstation
            </h2>
            <p className="text-sm text-blue-100 leading-relaxed">
              Real-time component compatibility engine, live wattage power calculation, laser cable routing, and 24-hour burn-in stress testing.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/pc-builder"
              className="px-6 py-3.5 bg-white text-blue-700 hover:bg-blue-50 active:bg-blue-100 text-xs sm:text-sm font-bold rounded-xl shadow-lg transition flex items-center gap-2"
            >
              Launch Custom PC Builder
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Corporate AMC & Business IT */}
      <AMCShowcase />

      {/* 8. Verified Reviews & Testimonials */}
      <Testimonials />

      {/* 9. Emergency Helpdesk & Booking Banner */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xs">
            <div className="space-y-2 text-center lg:text-left">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-100/60 px-3 py-1 rounded-full border border-blue-200">
                Direct Technical Assistance
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Need Fast Doorstep Pickup or On-Site Corporate Assessment?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
                Our senior technicians and field engineers are on standby for emergency breakdown service.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a
                href="tel:+919820012345"
                className="inline-flex items-center gap-2 px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition"
              >
                <Phone className="w-4 h-4 text-blue-400" />
                Call Helpdesk: +91 98200 12345
              </a>
              <a
                href="https://wa.me/919820012345?text=Hello%20Apar%20System,%20I%20need%20technical%20support"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
