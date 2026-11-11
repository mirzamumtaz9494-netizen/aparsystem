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
  Clock
} from 'lucide-react';

const SERVICES = [
  {
    id: 'chip-level',
    icon: Cpu,
    title: 'Motherboard Chip-Level Repair',
    desc: 'Short circuit tracing, dead power rail restoration, charging IC replacement, and BGA reballing.',
    time: '24 - 48 Hours',
    startingPrice: '₹2,200',
    tags: ['Dead Laptop', 'No Display', 'MOSFET Burn']
  },
  {
    id: 'screen-replace',
    icon: Monitor,
    title: 'Original Screen Replacement',
    desc: 'Full HD, 2K, 4K, 120Hz/144Hz IPS panels with factory zero dead-pixel guarantee and warranty.',
    time: '45 - 90 Mins',
    startingPrice: '₹2,499',
    tags: ['Lines on Screen', 'Flickering', 'Cracked Glass']
  },
  {
    id: 'liquid-damage',
    icon: Droplets,
    title: 'Liquid Spill & Ultrasonic Decontamination',
    desc: 'Automated chemical wash to neutralize coffee, water, and juice corrosion before trace burnout.',
    time: '24 Hours',
    startingPrice: '₹1,500',
    tags: ['Coffee Spill', 'Water Ingress', 'Corrosion Removal']
  },
  {
    id: 'ssd-ram',
    icon: HardDrive,
    title: 'SSD & RAM High-Speed Upgrade',
    desc: 'Upgrade sluggish systems to PCIe Gen4 NVMe. Cloned bit-for-bit with corporate BitLocker intact.',
    time: '30 - 60 Mins',
    startingPrice: '₹2,100',
    tags: ['10x Faster', 'No Data Loss', 'Gen4 NVMe']
  },
  {
    id: 'battery-power',
    icon: BatteryCharging,
    title: 'Battery & DC Power Jack Service',
    desc: 'OEM certified lithium-polymer battery packs and reinforced soldered DC charging ports.',
    time: '30 Mins',
    startingPrice: '₹1,899',
    tags: ['Draining Fast', 'Loose Jack', 'Backup Test']
  },
  {
    id: 'hinge-repair',
    icon: Wrench,
    title: 'Laptop Hinge & Body Fabrication',
    desc: 'Industrial epoxy bonding and brass nut anchoring to restore cracked bases without buying new frames.',
    time: '2 - 4 Hours',
    startingPrice: '₹1,200',
    tags: ['Stuck Lid', 'Cracked Bezel', 'Reinforced']
  },
  {
    id: 'data-recovery',
    icon: ShieldAlert,
    title: 'Data Recovery & Enterprise OS Clones',
    desc: 'Recovery from crashed drives, raw partitions, and ransomware locked drives with NDA protection.',
    time: 'Same Day',
    startingPrice: '₹1,999',
    tags: ['BitLocker', 'Deleted Files', 'Corrupted OS']
  },
  {
    id: 'amc-service',
    icon: Building2,
    title: 'Corporate AMC & IT Infrastructure',
    desc: 'Scheduled monthly hardware maintenance, network tuning, and emergency breakdown SLA contracts.',
    time: 'SLA < 2 Hours',
    startingPrice: 'Custom Plan',
    tags: ['Offices', 'Workstations', 'Dedicated Tech']
  }
];

export default function ServicesGrid() {
  return (
    <section className="py-16 bg-slate-50 border-b border-slate-200" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-100/60 px-3 py-1 rounded-full border border-blue-200">
              Specialized Service Centers
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3 tracking-tight">
              Master-Level Laptop & Desktop Repairs
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-xl">
              Equipped with industrial rework machines and factory spares for Dell, HP, Lenovo, Apple, and custom gaming PCs.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 bg-white hover:bg-blue-50 px-4 py-2.5 rounded-xl border border-blue-200 transition"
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
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {s.time}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition">
                    {s.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {s.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {s.tags.map((t, idx) => (
                      <span key={idx} className="text-[10px] font-semibold bg-slate-50 text-slate-600 border border-slate-200/80 px-2 py-0.5 rounded-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Estimate</span>
                    <span className="text-sm font-black text-slate-900">{s.startingPrice}</span>
                  </div>
                  <Link
                    href={`/book-repair?issue=${encodeURIComponent(s.id)}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition"
                  >
                    Book Now <ArrowRight className="w-3 h-3" />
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
