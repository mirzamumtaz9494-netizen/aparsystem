import React from 'react';
import { Microscope, ShieldCheck, Zap, Truck } from 'lucide-react';

export default function TrustBadges() {
  const pillars = [
    {
      icon: Microscope,
      title: 'Advanced Chip-Level Lab',
      desc: 'Equipped with infrared BGA rework stations, thermal cameras, and digital oscilloscopes for microscopic trace repair.'
    },
    {
      icon: ShieldCheck,
      title: '90-Day to 1-Yr Warranty',
      desc: 'Every hardware repair and refurbished laptop carries an official written warranty with no-hassle claims.'
    },
    {
      icon: Zap,
      title: 'Same-Day Express Service',
      desc: 'Screen, battery, keyboard, and SSD upgrades completed in under 90 minutes with zero data loss.'
    },
    {
      icon: Truck,
      title: 'Secure Doorstep Pickup',
      desc: 'Insured transit pouches and prompt coordination for customer and corporate pickup across the city.'
    }
  ];

  return (
    <section className="py-12 bg-white border-b border-amber-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-amber-900 uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
            Why Apar Systems
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900 mt-3 tracking-tight">
            The Trust Standard in IT Sales &amp; Repair
          </h2>
          <p className="text-sm text-stone-600 mt-2">
            We don’t replace entire boards when a single micro-component fails. We repair at the silicon level, saving you up to 70% in costs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-[#fffbeb] hover:bg-white border border-amber-200 hover:border-amber-400 hover:shadow-lg hover:shadow-amber-500/10 transition duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center group-hover:bg-amber-400 group-hover:text-stone-950 transition">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-stone-900 mt-4 group-hover:text-amber-800 transition">
                  {pillar.title}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed mt-2">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
