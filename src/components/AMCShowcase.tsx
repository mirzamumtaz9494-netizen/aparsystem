import React from 'react';
import Link from 'next/link';
import { Building2, CheckCircle2, ArrowRight, FileCheck } from 'lucide-react';

export default function AMCShowcase() {
  const plans = [
    {
      name: 'Standard Corporate',
      badge: 'Small Offices (5 - 15 PCs)',
      price: '₹499',
      period: 'per system / quarter',
      desc: 'Ideal for small consultancies, CA offices, and clinics requiring periodic tune-ups.',
      features: [
        'Quarterly comprehensive internal cleaning & dust removal',
        'OS health, antivirus & firewall definition updates',
        '3 emergency breakdown calls included per quarter',
        'Discounted rates on hardware upgrades & spares',
        'Email & Phone remote support during business hours'
      ],
      popular: false
    },
    {
      name: 'Business Pro AMC',
      badge: 'Growing Teams (15 - 50 PCs)',
      price: '₹899',
      period: 'per system / quarter',
      desc: 'Our most popular comprehensive plan with rapid 4-hour on-site SLA.',
      features: [
        'Monthly on-site preventive maintenance visits',
        'Unlimited breakdown call-outs with guaranteed 4-hour SLA',
        'Free standby buffer laptops during major chip repairs',
        'Network switch, router & Wi-Fi mesh optimization',
        'Scheduled data backup audit & ransomware protection',
        'Priority counter at Apar Central Service Lab'
      ],
      popular: true
    },
    {
      name: 'Enterprise Mission-Critical',
      badge: '50+ Workstations & Servers',
      price: 'Custom',
      period: 'tailored SLA contract',
      desc: 'Dedicated on-site IT technicians, server room management, and 2-hour emergency SLA.',
      features: [
        'Dedicated resident engineer on-site (Full-time or Part-time)',
        'Windows Server, Active Directory, NAS & firewall management',
        'Quarterly thermal imaging audit of server rack nodes',
        'Zero-downtime hardware hot-swap guarantees',
        'Executive VIP laptop priority support 24/7',
        'Custom Monthly Executive IT Health Reports'
      ],
      popular: false
    }
  ];

  return (
    <section className="py-16 bg-stone-900 text-white relative overflow-hidden" id="amc">
      {/* Glow effect */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/40 text-xs font-bold uppercase tracking-wider mb-3">
            <Building2 className="w-3.5 h-3.5" />
            Corporate IT Annual Maintenance Contracts
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Keep Your Office Running Without Tech Downtime
          </h2>
          <p className="text-sm sm:text-base text-stone-300 mt-3">
            Prevent costly system crashes, maintain high staff productivity, and get guaranteed on-site response SLAs with Apar Systems AMC.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((p, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 relative ${
                p.popular
                  ? 'bg-gradient-to-b from-stone-800 to-stone-900 border-2 border-amber-400 shadow-2xl shadow-amber-500/20'
                  : 'bg-stone-800/60 border border-stone-700 hover:border-amber-400/50'
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-400 text-stone-950 text-[11px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md">
                  Most Chosen by Businesses
                </div>
              )}

              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wide block">
                  {p.badge}
                </span>
                <h3 className="text-xl font-bold text-white mt-1">
                  {p.name}
                </h3>
                <p className="text-xs text-stone-400 mt-2 min-h-[36px]">
                  {p.desc}
                </p>

                <div className="mt-5 pb-5 border-b border-stone-700/80 flex items-baseline gap-1.5">
                  <span className="text-3xl font-black text-white">{p.price}</span>
                  <span className="text-xs text-stone-400 font-medium">/{p.period}</span>
                </div>

                <ul className="mt-6 space-y-3">
                  {p.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs text-stone-300">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-stone-700/50">
                <Link
                  href={`/amc?plan=${encodeURIComponent(p.name)}`}
                  className={`w-full py-3 px-4 rounded-xl text-center text-xs font-extrabold flex items-center justify-center gap-2 transition ${
                    p.popular
                      ? 'bg-amber-400 hover:bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/25'
                      : 'bg-stone-700 hover:bg-amber-400 text-white hover:text-stone-950'
                  }`}
                >
                  Request Corporate Proposal <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Corporate Trust Footer */}
        <div className="mt-12 p-6 rounded-2xl bg-stone-800/40 border border-stone-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <FileCheck className="w-8 h-8 text-amber-400" />
            <div>
              <p className="text-sm font-bold text-white">Need a customized multi-branch IT proposal?</p>
              <p className="text-xs text-stone-400">We manage IT infrastructure for over 150+ corporate clients across the region.</p>
            </div>
          </div>
          <Link
            href="/amc"
            className="inline-flex items-center gap-2 text-xs font-bold text-amber-300 hover:text-stone-950 hover:bg-amber-400 bg-amber-400/15 border border-amber-400/40 px-4 py-2.5 rounded-xl transition"
          >
            Request Custom SLA Proposal <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
