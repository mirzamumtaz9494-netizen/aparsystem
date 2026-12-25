import React from 'react';
import Link from 'next/link';
import { Phone, MessageCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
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
      <section className="py-14 bg-[#fffbeb] border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold text-amber-900 uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                Frictionless Service Intake
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">
                Select Your Device &amp; Issue for Free 15-Minute Diagnosis
              </h2>
              <p className="text-sm text-stone-600 leading-relaxed">
                Choose your brand and reported hardware fault to view technical service scope, turnaround times, and reserve a bench slot or doorstep pickup.
              </p>

              <div className="space-y-2.5 pt-2 text-xs font-semibold text-stone-700">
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
                  <span>Prompt Technical Consultation &amp; Call Support</span>
                </div>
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
      <section className="py-14 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-stone-950 relative overflow-hidden border-b border-amber-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest bg-stone-950/10 text-stone-950 border border-stone-950/20 px-3 py-1 rounded-full">
              Apar Custom Rig Configurator
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Build a Basic 8GB Office Desktop or 4K AI Workstation
            </h2>
            <p className="text-sm text-stone-900 font-medium leading-relaxed">
              Real-time component compatibility engine, live wattage power calculation, clean cable routing, and 24-hour burn-in stress testing.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/pc-builder"
              className="px-6 py-3.5 bg-stone-950 text-amber-400 hover:bg-stone-800 text-xs sm:text-sm font-extrabold rounded-xl shadow-lg transition flex items-center gap-2"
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
      <section className="py-12 bg-[#fffbeb] border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-amber-200 rounded-3xl p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xs">
            <div className="space-y-2 text-center lg:text-left">
              <span className="text-xs font-bold text-amber-900 uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                Direct Technical Assistance
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
                Need Fast Doorstep Pickup or On-Site Corporate Assessment?
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 max-w-xl">
                Visit #250, Chenoy Trade Center, Parklane, Secunderabad or call our technicians on standby.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a
                href="tel:+918686755610"
                className="inline-flex items-center gap-2 px-5 py-3 bg-stone-950 hover:bg-stone-800 text-amber-400 font-bold text-xs rounded-xl transition"
              >
                <Phone className="w-4 h-4" />
                Call: +91 86867 55610
              </a>
              <a
                href="https://wa.me/918686755610?text=Hello%20Apar%20Systems,%20I%20need%20technical%20support"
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
