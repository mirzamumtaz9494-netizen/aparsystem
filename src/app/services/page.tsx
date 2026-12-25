'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Wrench, 
  Cpu, 
  Monitor, 
  Droplets, 
  HardDrive, 
  BatteryCharging, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  HelpCircle, 
  ChevronDown, 
  ArrowRight,
  Microscope,
  Flame,
  FileCheck
} from 'lucide-react';

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const detailedServices = [
    {
      id: 'chip-level',
      icon: Cpu,
      title: 'Motherboard BGA & Silicon Chip-Level Repair',
      desc: 'When other centers say "Motherboard must be replaced", we repair the faulty micro-capacitors, shorted MOSFETs, charging ICs, or corrupted BIOS chips for clean component restoration.',
      warranty: '90-Day Written Warranty',
      time: '24 - 48 Hours',
      features: [
        'Infrared BGA Rework Station for clean chip desoldering',
        'Thermal camera fault isolation for micro-shorts',
        'Official 90-Day hardware replacement warranty',
        'Dual-rail voltage stabilization & power filter rebuild'
      ]
    },
    {
      id: 'screen-replace',
      icon: Monitor,
      title: 'Laptop Screen & Panel Replacement',
      desc: 'Factory original IPS, OLED, 144Hz/240Hz gaming panels with 100% color gamut and zero dead-pixel guarantee.',
      warranty: 'Zero Dead-Pixel Guarantee',
      time: '45 - 90 Minutes',
      features: [
        'FHD, 2K QHD, 4K UHD, and Retina compatible displays',
        'Same-day express replacement while you wait',
        'Clean bezel fitting without dust or light bleeding',
        'Touch-screen digitizer and 360-convertible hinges'
      ]
    },
    {
      id: 'liquid-damage',
      icon: Droplets,
      title: 'Liquid Spill & Ultrasonic Decontamination',
      desc: 'Spilled tea, water, or coffee? Bringing it in quickly allows us to neutralize acids with ultrasonic chemical immersion before copper traces permanently vaporize.',
      warranty: 'Trace Decontamination Care',
      time: '24 Hours',
      features: [
        'Multi-stage ultrasonic chemical cleaning tank',
        'Dehydration vacuum chamber drying cycle',
        'Component corrosion scraping & green-oil trace sealing',
        'Keyboard & trackpad membrane testing'
      ]
    },
    {
      id: 'ssd-ram',
      icon: HardDrive,
      title: 'SSD High-Speed Upgrade & Data Migration',
      desc: 'Make older laptops run up to 10x faster with ultra-fast PCIe Gen4 NVMe SSDs. We clone your exact operating system, files, and corporate BitLocker intact.',
      warranty: '3 to 5 Years Hardware Warranty',
      time: '30 - 60 Minutes',
      features: [
        'Zero data loss byte-level disk cloning',
        'Top brands: Crucial, Samsung, WD Black, Kingston',
        'Up to 7,400 MB/s read speeds for instant boots',
        'RAM expansion up to 64GB DDR4/DDR5'
      ]
    },
    {
      id: 'battery-power',
      icon: BatteryCharging,
      title: 'Battery Packs & DC Jack Micro-Soldering',
      desc: 'Original replacement batteries for Dell, HP, Lenovo, Apple MacBook, and ASUS with verified battery health cycles.',
      warranty: '6 to 12 Months Warranty',
      time: '30 Minutes',
      features: [
        'Genuine Grade-A lithium cells with safety thermal fuses',
        '6 to 12 months replacement warranty card',
        'Reinforced soldered DC power jacks that never wobble',
        'Original OEM 65W, 100W, and 240W power bricks'
      ]
    },
    {
      id: 'hinge-repair',
      icon: Wrench,
      title: 'Laptop Hinge & Broken Body Shell Fabrication',
      desc: 'Broken hinges rip out screw mounts from plastic bases. Our precision brass insert grafting and industrial chemical resin restore structural rigidity stronger than factory.',
      warranty: 'Reinforced Anchor Warranty',
      time: '2 - 4 Hours',
      features: [
        'Brass threaded nut grafting into base plastics',
        'Torque adjustment to prevent future panel cracking',
        'Saves you thousands compared to buying full body shells',
        'Smooth lid opening restored'
      ]
    }
  ];

  const faqs = [
    {
      q: 'Do you charge for diagnosis if I decide not to proceed with the repair?',
      a: 'No! At Apar System, we adhere to a strict No-Fix, No-Fee & Free 15-Minute Bench Diagnosis policy. If we examine your device and you choose not to proceed with the quote, you pay zero diagnostic fees.'
    },
    {
      q: 'Is my data safe during motherboard or hardware repair?',
      a: 'Absolutely. We prioritize customer privacy. For hardware and chip-level repairs, your internal storage drive can be detached in front of you or kept encrypted. We also sign non-disclosure agreements (NDA) for corporate fleets.'
    },
    {
      q: 'What kind of warranty is provided on repairs?',
      a: 'All chip-level motherboard repairs carry a written 90-day warranty. Spare parts such as new screens, batteries, and NVMe SSDs carry full 6-month to 3-year manufacturer replacement warranties.'
    },
    {
      q: 'How does your Doorstep Pickup & Delivery work?',
      a: 'When you submit a Doorstep Pickup request, our technical support team will contact you directly to confirm your location and preferred pickup time slot. Our courier arrives with a tamper-evident padded security pouch, safely transports your device to our central lab, and returns it once service is completed.'
    }
  ];

  return (
    <div className="py-12 bg-[#fffbeb] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-amber-900 uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
            Apar Service Infrastructure
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-stone-900 mt-3 tracking-tight">
            Specialized Laptop &amp; Desktop Repair Services
          </h1>
          <p className="text-sm text-stone-600 mt-2">
            Silicon-level diagnostics, certified OEM spares, and high-precision micro-soldering labs.
          </p>
        </div>

        {/* 6-Step Repair Flow */}
        <div className="bg-white rounded-3xl border border-amber-200 shadow-md p-6 sm:p-8 mb-12">
          <h2 className="text-base font-bold text-stone-900 uppercase tracking-wider mb-6 flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-700" />
            Our Transparent 6-Stage Service Workflow
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {[
              { step: '01', title: 'Check-In', desc: 'Job sheet logged with photos & serial number.' },
              { step: '02', title: 'Free Audit', desc: '15-min bench & thermal camera diagnosis.' },
              { step: '03', title: 'Pre-Approval', desc: 'Transparent quote shared before repair.' },
              { step: '04', title: 'Chip Repair', desc: 'OEM micro-soldering & component swap.' },
              { step: '05', title: 'Burn-In QC', desc: 'Thermal stress & benchmark certification.' },
              { step: '06', title: 'Warranty Return', desc: 'Delivered with 90-day warranty card.' }
            ].map((st, idx) => (
              <div key={idx} className="p-4 bg-[#fffbeb] rounded-2xl border border-amber-200 flex flex-col justify-between">
                <div>
                  <span className="text-xl font-black text-amber-700 block mb-1">{st.step}</span>
                  <h4 className="text-xs font-bold text-stone-900">{st.title}</h4>
                  <p className="text-[11px] text-stone-500 mt-1 leading-snug">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {detailedServices.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.id}
                className="bg-white rounded-2xl border border-amber-200 p-6 shadow-sm hover:border-amber-400 hover:shadow-xl hover:shadow-amber-500/15 transition duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center group-hover:bg-amber-400 group-hover:text-stone-950 transition">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-stone-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                      {s.time}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-stone-900 group-hover:text-amber-800 transition">
                    {s.title}
                  </h3>
                  <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                    {s.desc}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs text-stone-700">
                    {s.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-amber-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 min-w-0">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-[11px] font-bold leading-tight">{s.warranty}</span>
                  </div>
                  <Link
                    href={`/book-repair?issue=${encodeURIComponent(s.id)}`}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-stone-950 bg-amber-400 hover:bg-amber-500 px-3.5 py-2 rounded-xl shadow-sm transition whitespace-nowrap shrink-0"
                  >
                    Book Service <ArrowRight className="w-3 h-3 shrink-0" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-amber-200 p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-black text-stone-900 tracking-tight mb-6 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-amber-700" />
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-amber-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-left p-4 font-bold text-sm text-stone-800 flex items-center justify-between gap-4 hover:bg-[#fffbeb] transition"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-stone-400 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="p-4 pt-0 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-amber-100 bg-[#fffbeb]/70">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
