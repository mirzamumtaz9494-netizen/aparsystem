import React from 'react';
import Link from 'next/link';
import { Phone, MessageCircle, ArrowRight, ShieldCheck, Laptop } from 'lucide-react';
import HomeHero from '@/components/HomeHero';
import TrustBadges from '@/components/TrustBadges';
import ServicesGrid from '@/components/ServicesGrid';
import FeaturedProducts from '@/components/FeaturedProducts';
import AMCShowcase from '@/components/AMCShowcase';
import Testimonials from '@/components/Testimonials';
import { db } from '@/lib/db';

export default function HomePage() {
  const products = db.getProducts();

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero with Instant Service Estimator Widget */}
      <HomeHero />

      {/* 2. Trust Badges & 4 Key Pillars */}
      <TrustBadges />

      {/* 3. Core Laptop & Desktop Repair Services */}
      <ServicesGrid />

      {/* 4. Hardware Sales & Certified Refurbished Catalog */}
      <FeaturedProducts products={products} />

      {/* 5. Custom PC Configurator Showcase Banner */}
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

      {/* 6. Corporate AMC & Business IT */}
      <AMCShowcase />

      {/* 7. Verified Reviews & Testimonials */}
      <Testimonials />

      {/* 8. Emergency Helpdesk & Booking Banner */}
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
