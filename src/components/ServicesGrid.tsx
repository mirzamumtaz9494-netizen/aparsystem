import React from 'react';
import Link from 'next/link';
import { 
  Cpu, 
  Monitor, 
  Droplets, 
  HardDrive, 
  BatteryCharging, 
  Wrench, 
  ShieldAlert, 
  Building2,
  ArrowRight,
  Clock,
  ShieldCheck
} from 'lucide-react';

const SERVICES = [
  {
    id: 'chip-level',
    icon: Cpu,
    title: 'Motherboard Chip-Level Repair',
    desc: 'Short circuit tracing, dead power rail restoration, charging IC replacement, and BGA reballing.',
    time: '24 - 48 Hours',
    warranty: '90-Day Hardware Warranty',
    tags: ['Dead Laptop', 'No Power', 'BGA Reballing']
  },
  {
    id: 'screen-replace',
    icon: Monitor,
    title: 'Original Screen Replacement',
    desc: 'Full HD, 2K, 4K, 120Hz/144Hz IPS panels with factory zero dead-pixel guarantee and warranty.',
    time: '45 - 90 Mins',
    warranty: 'Zero-Dead Pixel Warranty',
    tags: ['Flickering', 'Cracked Glass', 'Lines on Display']
  },
  {
    id: 'liquid-damage',
    icon: Droplets,
    title: 'Liquid Spill & Ultrasonic Care',
    desc: 'Automated chemical wash to neutralize coffee, water, and juice corrosion before trace burnout.',
    time: '24 Hours',
    warranty: 'Trace Restoration Care',
    tags: ['Coffee Spill', 'Water Ingress', 'Corrosion Neutralized']
  },
  {
    id: 'ssd-ram',
    icon: HardDrive,
    title: 'SSD & RAM High-Speed Upgrade',
    desc: 'Upgrade sluggish systems to PCIe Gen4 NVMe. Cloned bit-for-bit with corporate BitLocker intact.',
    time: '30 - 60 Mins',
    warranty: '3-Year Brand Warranty',
    tags: ['10x Faster', 'Zero Data Loss', 'Gen4 NVMe']
  },
  {
    id: 'battery-power',
    icon: BatteryCharging,
    title: 'Battery & DC Power Jack Service',
    desc: 'OEM certified lithium-polymer battery packs and reinforced soldered DC charging ports.',
    time: '30 Mins',
    warranty: '6 - 12 Months Warranty',
    tags: ['Fast Battery Drain', 'Loose Port', 'Backup Tested']
  },
  {
    id: 'hinge-repair',
    icon: Wrench,
    title: 'Laptop Hinge & Body Fabrication',
    desc: 'Industrial epoxy bonding and brass nut anchoring to restore cracked bases without buying new frames.',
    time: '2 - 4 Hours',
    warranty: 'Structural Reinforcement',
    tags: ['Stuck Lid', 'Cracked Bezel', 'Brass Insert Nut']
  },
  {
    id: 'data-recovery',
    icon: ShieldAlert,
    title: 'Data Recovery & Networking',
    desc: 'Data recovery from crashed drives, plus office LAN networking and CCTV sales & installation.',
    time: 'Same Day',
    warranty: 'Confidentiality NDA Protected',
    tags: ['Data Recovery', 'Networking', 'CCTV Setup']
  },
  {
    id: 'amc-service',
    icon: Building2,
    title: 'Corporate AMC & Rentals',
    desc: 'Scheduled monthly hardware maintenance, corporate laptop rentals, and emergency breakdown SLA contracts.',
    time: 'SLA < 2 Hours',
    warranty: 'Guaranteed On-Site SLA',
    tags: ['Offices', 'System Rentals', 'Dedicated Tech']
  }
];

export default function ServicesGrid() {
  return (
    <section className="py-16 bg-amber-50/90 border-b border-amber-200" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold text-amber-900 uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
              Specialized Service Centers
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900 mt-3 tracking-tight">
              Master-Level Laptop &amp; Desktop Repairs
            </h2>
            <p className="text-sm text-stone-600 mt-1 max-w-xl">
              Equipped with industrial rework machines and factory spares for Dell, HP, Lenovo, Toshiba, Apple, and custom gaming PCs.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-stone-950 hover:bg-amber-400 bg-white px-4 py-2.5 rounded-xl border border-amber-300 transition shadow-2xs"
          >
            Explore All 15+ Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.id}
                className="bg-white rounded-2xl p-6 border border-amber-200 hover:border-amber-400 hover:shadow-xl hover:shadow-amber-500/15 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center group-hover:bg-amber-400 group-hover:text-stone-950 transition">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-stone-700 bg-amber-50 px-2 py-0.5 rounded-md flex items-center gap-1 border border-amber-200">
                      <Clock className="w-3 h-3 text-amber-700" />
                      {s.time}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-stone-900 group-hover:text-amber-800 transition">
                    {s.title}
                  </h3>
                  <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                    {s.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {s.tags.map((t, idx) => (
                      <span key={idx} className="text-[10px] font-semibold bg-[#fffbeb] text-stone-700 border border-amber-200 px-2 py-0.5 rounded-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-amber-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 min-w-0">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-[11px] font-bold leading-tight">{s.warranty}</span>
                  </div>
                  <Link
                    href={`/book-repair?issue=${encodeURIComponent(s.id)}`}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-stone-950 bg-amber-400 hover:bg-amber-500 px-3 py-1.5 rounded-lg transition whitespace-nowrap shrink-0"
                  >
                    Book Service <ArrowRight className="w-3 h-3 shrink-0" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
