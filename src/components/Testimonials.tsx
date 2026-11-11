import React from 'react';
import { Star, Quote, CheckCircle, ShieldCheck } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Vikas Agarwal',
      role: 'Director of Engineering, FinScale Tech',
      text: 'Our company has 65 Dell and ThinkPad laptops under Apar System Business Pro AMC. When a water pipe leaked in our server room, their team dispatched engineers within 45 minutes, salvaged the hardware, and minimized our downtime to zero.',
      rating: 5,
      service: 'Corporate AMC (65 Systems)'
    },
    {
      name: 'Dr. Ananya Sen',
      role: 'Clinical Researcher, Lifecare Labs',
      text: 'Dell official service center quoted ₹42,000 saying my motherboard was completely dead and unrepairable. Apar System repaired the board at the chip level for ₹3,800 with a 90-day warranty. It has been running flawlessly for 8 months now!',
      rating: 5,
      service: 'Chip-Level Motherboard Repair'
    },
    {
      name: 'Rahul Singhania',
      role: 'Freelance 3D Animator & Editor',
      text: 'Used their Custom PC Builder to assemble a Ryzen 9 + RTX 4080 Super workstation. Cable management was spotless, thermal benchmarks were stress-tested for 24 hours, and delivery was prompt with all original component warranty boxes.',
      rating: 5,
      service: 'Custom Workstation Assembly'
    }
  ];

  return (
    <section className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-1 text-amber-400 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400" />
            ))}
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Trusted by 12,000+ Professionals & Businesses
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Rated 4.9 / 5.0 stars across verified Google Reviews and corporate enterprise contracts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, idx) => (
            <div
              key={idx}
              className="p-7 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between hover:shadow-lg hover:border-blue-300 transition duration-300"
            >
              <div>
                <Quote className="w-8 h-8 text-blue-200 mb-3" />
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  &ldquo;{r.text}&rdquo;
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{r.name}</h4>
                    <p className="text-xs text-slate-500">{r.role}</p>
                  </div>
                  <span className="text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-sm">
                    {r.service}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
