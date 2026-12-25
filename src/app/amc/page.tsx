'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  Building2, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  Users, 
  Laptop, 
  FileCheck, 
  Send,
  Check,
  Server,
  Headphones
} from 'lucide-react';

function AMCContent() {
  const searchParams = useSearchParams();

  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [systemCount, setSystemCount] = useState(25);
  const [plan, setPlan] = useState<'Standard' | 'Business Pro' | 'Enterprise 24/7'>('Business Pro');

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const urlPlan = searchParams.get('plan');
    if (urlPlan) {
      if (urlPlan.includes('Standard')) setPlan('Standard');
      else if (urlPlan.includes('Enterprise')) setPlan('Enterprise 24/7');
      else setPlan('Business Pro');
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!companyName || !contactPerson || !phone) {
      setErrorMsg('Please fill in Company Name, Contact Person, and Phone Number.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/amc', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName,
          contactPerson,
          email,
          phone,
          location,
          systemCount,
          plan
        })
      });

      if (!res.ok) throw new Error('Failed to record AMC inquiry');
      setSubmitted(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      setErrorMsg(message || 'Error submitting proposal request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-12 bg-[#fffbeb] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-amber-900 uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
            Enterprise IT Infrastructure
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-stone-900 mt-3 tracking-tight">
            Corporate Annual Maintenance Contracts (AMC)
          </h1>
          <p className="text-sm sm:text-base text-stone-600 mt-2">
            Eliminate tech bottlenecks and unplanned IT breakdowns. Serving 150+ corporations, software companies, and educational labs.
          </p>
        </div>

        {/* Value Metrics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white p-5 rounded-2xl border border-amber-200 text-center">
            <span className="text-2xl font-black text-amber-700">{'< 4 Hours'}</span>
            <p className="text-xs font-bold text-stone-700 mt-1">Guaranteed On-Site SLA</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-amber-200 text-center">
            <span className="text-2xl font-black text-emerald-600">100% Free</span>
            <p className="text-xs font-bold text-stone-700 mt-1">Standby Buffer Laptops</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-amber-200 text-center">
            <span className="text-2xl font-black text-amber-700">Monthly</span>
            <p className="text-xs font-bold text-stone-700 mt-1">Preventive Health Audits</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-amber-200 text-center">
            <span className="text-2xl font-black text-amber-600">Zero</span>
            <p className="text-xs font-bold text-stone-700 mt-1">Hidden Call-Out Fees</p>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 items-stretch">
          {/* Plan 1 */}
          <div className={`p-7 rounded-3xl bg-white border flex flex-col justify-between ${plan === 'Standard' ? 'border-2 border-amber-500 shadow-xl' : 'border-amber-200 shadow-sm'}`}>
            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wide">5 - 15 Systems</span>
              <h3 className="text-xl font-bold text-stone-900 mt-1">Standard Corporate</h3>
              <p className="text-xs text-stone-500 mt-1">Quarterly tune-ups and on-demand breakdown support.</p>

              <div className="my-5 pb-5 border-b border-amber-100">
                <span className="text-3xl font-black text-stone-900">₹499</span>
                <span className="text-xs text-stone-500"> / system / quarter</span>
              </div>

              <ul className="space-y-2.5 text-xs text-stone-600">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> Quarterly deep internal dust cleanup</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> OS health &amp; antivirus patch updates</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> 3 breakdown emergency visits included</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> 15% discount on all spare parts</li>
              </ul>
            </div>

            <button
              onClick={() => setPlan('Standard')}
              className={`mt-6 w-full py-2.5 rounded-xl text-xs font-extrabold transition ${plan === 'Standard' ? 'bg-amber-400 text-stone-950' : 'bg-[#fffbeb] text-stone-700 hover:bg-amber-100 border border-amber-200'}`}
            >
              {plan === 'Standard' ? 'Selected Plan' : 'Select Plan'}
            </button>
          </div>

          {/* Plan 2 */}
          <div className={`p-7 rounded-3xl bg-white border flex flex-col justify-between relative ${plan === 'Business Pro' ? 'border-2 border-amber-500 shadow-2xl' : 'border-amber-200 shadow-sm'}`}>
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-400 text-stone-950 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
              Most Popular
            </div>

            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wide">15 - 50 Systems</span>
              <h3 className="text-xl font-bold text-stone-900 mt-1">Business Pro AMC</h3>
              <p className="text-xs text-stone-500 mt-1">Guaranteed 4-hour SLA &amp; standby laptops.</p>

              <div className="my-5 pb-5 border-b border-amber-100">
                <span className="text-3xl font-black text-stone-900">₹899</span>
                <span className="text-xs text-stone-500"> / system / quarter</span>
              </div>

              <ul className="space-y-2.5 text-xs text-stone-600">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> Monthly on-site preventive visit</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> <strong>Unlimited breakdown visits</strong></li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> Free buffer standby laptops</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> Network &amp; Wi-Fi router tuning</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> Scheduled automated data backup audit</li>
              </ul>
            </div>

            <button
              onClick={() => setPlan('Business Pro')}
              className={`mt-6 w-full py-2.5 rounded-xl text-xs font-extrabold transition ${plan === 'Business Pro' ? 'bg-amber-400 text-stone-950 shadow-md' : 'bg-[#fffbeb] text-stone-700 hover:bg-amber-100 border border-amber-200'}`}
            >
              {plan === 'Business Pro' ? 'Selected Plan' : 'Select Plan'}
            </button>
          </div>

          {/* Plan 3 */}
          <div className={`p-7 rounded-3xl bg-white border flex flex-col justify-between ${plan === 'Enterprise 24/7' ? 'border-2 border-amber-500 shadow-xl' : 'border-amber-200 shadow-sm'}`}>
            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wide">50+ Systems</span>
              <h3 className="text-xl font-bold text-stone-900 mt-1">Enterprise 24/7</h3>
              <p className="text-xs text-stone-500 mt-1">Dedicated resident on-site engineer &amp; server management.</p>

              <div className="my-5 pb-5 border-b border-amber-100">
                <span className="text-3xl font-black text-stone-900">Custom</span>
                <span className="text-xs text-stone-500"> / tailored enterprise SLA</span>
              </div>

              <ul className="space-y-2.5 text-xs text-stone-600">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> Dedicated resident engineer on-site</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> 2-Hour emergency critical SLA</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> Server, Active Directory &amp; Firewall</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> Thermal camera server rack audit</li>
              </ul>
            </div>

            <button
              onClick={() => setPlan('Enterprise 24/7')}
              className={`mt-6 w-full py-2.5 rounded-xl text-xs font-extrabold transition ${plan === 'Enterprise 24/7' ? 'bg-amber-400 text-stone-950' : 'bg-[#fffbeb] text-stone-700 hover:bg-amber-100 border border-amber-200'}`}
            >
              {plan === 'Enterprise 24/7' ? 'Selected Plan' : 'Select Plan'}
            </button>
          </div>
        </div>

        {/* Corporate Proposal Request Form */}
        <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-amber-200 shadow-xl p-8 sm:p-10">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-black text-stone-900 tracking-tight">
              Request Customized Corporate AMC Proposal
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1">
              Selected Tier: <strong className="text-amber-800">{plan}</strong>. Our enterprise relations director will prepare an official proposal.
            </p>
          </div>

          {submitted ? (
            <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-2xl text-center">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-stone-900">Proposal Request Received!</h3>
              <p className="text-xs text-stone-600 mt-1 max-w-md mx-auto">
                Thank you, {contactPerson}. Our enterprise team will draft the SLA proposal for {companyName} ({systemCount} systems under {plan} AMC) and call you at {phone}.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-lg"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {errorMsg && (
                <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Company / Organization Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Acme Tech Solutions Pvt Ltd"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full text-xs font-medium bg-[#fffbeb] border border-amber-200 rounded-xl p-3 focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Contact Person Name &amp; Designation *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Varma (IT Manager)"
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    className="w-full text-xs font-medium bg-[#fffbeb] border border-amber-200 rounded-xl p-3 focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 86867 55610"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full text-xs font-medium bg-[#fffbeb] border border-amber-200 rounded-xl p-3 focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Official Work Email
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. it@acmetech.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs font-medium bg-[#fffbeb] border border-amber-200 rounded-xl p-3 focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Office Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Parklane, Secunderabad"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full text-xs font-medium bg-[#fffbeb] border border-amber-200 rounded-xl p-3 focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              {/* Number of Systems Slider */}
              <div className="p-4 bg-[#fffbeb] rounded-2xl border border-amber-200">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Total Laptops &amp; Desktops to Cover
                  </label>
                  <span className="text-base font-black text-amber-800">{systemCount} Units</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="200"
                  step="5"
                  value={systemCount}
                  onChange={(e) => setSystemCount(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
                <div className="flex justify-between text-[10px] text-stone-400 mt-1">
                  <span>5 PCs</span>
                  <span>50 PCs</span>
                  <span>100 PCs</span>
                  <span>200+ PCs</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 bg-amber-400 hover:bg-amber-500 active:bg-amber-600 disabled:opacity-50 text-stone-950 font-extrabold text-sm rounded-xl shadow-lg shadow-amber-500/25 transition flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Generating Proposal Request...' : 'Send Proposal Request & Schedule Site Audit'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AMCPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-stone-500">Loading AMC...</div>}>
      <AMCContent />
    </Suspense>
  );
}
