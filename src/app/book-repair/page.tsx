'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Wrench, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  Laptop, 
  AlertCircle,
  Truck,
  ArrowRight,
  Phone,
  Home
} from 'lucide-react';

function BookRepairContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [deviceType, setDeviceType] = useState('Laptop');
  const [brand, setBrand] = useState('Dell');
  const [model, setModel] = useState('');
  const [serialNumber, setSerialNumber] = useState('');
  const [issueCategory, setIssueCategory] = useState('Screen / Display Issue');
  const [problemDescription, setProblemDescription] = useState('');
  const [serviceType, setServiceType] = useState<'WALK_IN' | 'DOORSTEP_PICKUP'>('WALK_IN');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [pickupAddress, setPickupAddress] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const urlDevice = searchParams.get('deviceType');
    const urlBrand = searchParams.get('brand');
    const urlIssue = searchParams.get('issue');

    if (urlDevice) setDeviceType(urlDevice);
    if (urlBrand) setBrand(urlBrand);
    if (urlIssue) {
      if (urlIssue === 'screen') setIssueCategory('Broken / Flickering Screen');
      else if (urlIssue === 'chip-level') setIssueCategory('Motherboard Chip-Level Repair');
      else if (urlIssue === 'battery') setIssueCategory('Battery / Power Adapter');
      else if (urlIssue === 'liquid') setIssueCategory('Liquid Spill & Ultrasonic Cleaning');
      else if (urlIssue === 'ssd-upgrade') setIssueCategory('SSD & RAM Speed Upgrade');
      else if (urlIssue === 'hinge') setIssueCategory('Hinge & Body Fabrication');
      else if (urlIssue === 'overheating') setIssueCategory('Overheating & Thermal Paste');
      else setIssueCategory(urlIssue);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMsg('Please enter customer name and contact phone number.');
      return;
    }

    if (serviceType === 'DOORSTEP_PICKUP' && !pickupAddress.trim()) {
      setErrorMsg('Please enter complete pickup address for doorstep collection.');
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch('/api/service-inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerName.trim(),
          customerPhone: customerPhone.trim(),
          customerEmail: customerEmail.trim() || undefined,
          serviceType,
          pickupAddress: serviceType === 'DOORSTEP_PICKUP' ? pickupAddress.trim() : undefined,
          deviceType,
          brand,
          model: model.trim() || `${brand} ${deviceType}`,
          serialNumber: serialNumber.trim() || undefined,
          issueCategory,
          problemDescription: problemDescription.trim() || `Service requested for ${issueCategory}`
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit service inquiry');
      }

      setSubmitted(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      setErrorMsg(message || 'An error occurred while submitting. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto py-16 px-4">
        <div className="bg-white rounded-3xl shadow-xl border border-amber-200 p-8 sm:p-10 text-center">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider border border-emerald-200">
            Request Received
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900 mt-3 tracking-tight">
            Request Submitted Successfully!
          </h2>
          <p className="text-base text-stone-700 font-medium mt-3 max-w-lg mx-auto">
            Thank you, <span className="font-bold text-stone-900">{customerName}</span>! Our team will contact you soon on <span className="font-bold text-amber-800">{customerPhone}</span> to discuss your repair and schedule your appointment.
          </p>

          <div className="my-6 p-5 bg-[#fffbeb] rounded-2xl border border-amber-200 text-left text-xs space-y-2">
            <div className="flex justify-between border-b border-amber-200 pb-2">
              <span className="text-stone-500 font-medium">Device:</span>
              <span className="font-bold text-stone-800">{brand} {deviceType} {model ? `(${model})` : ''}</span>
            </div>
            <div className="flex justify-between border-b border-amber-200 pb-2">
              <span className="text-stone-500 font-medium">Reported Issue:</span>
              <span className="font-bold text-stone-800">{issueCategory}</span>
            </div>
            <div className="flex justify-between border-b border-amber-200 pb-2">
              <span className="text-stone-500 font-medium">Service Mode:</span>
              <span className="font-bold text-stone-800">
                {serviceType === 'DOORSTEP_PICKUP' ? 'Doorstep Insured Pickup' : 'Direct Walk-In to Service Hub'}
              </span>
            </div>
            {serviceType === 'DOORSTEP_PICKUP' && pickupAddress && (
              <div className="flex justify-between pt-1">
                <span className="text-stone-500 font-medium">Pickup Address:</span>
                <span className="font-bold text-stone-800 text-right max-w-xs">{pickupAddress}</span>
              </div>
            )}
          </div>

          <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-xs text-stone-700 mb-6 flex items-center justify-center gap-2">
            <Phone className="w-4 h-4 text-amber-700 shrink-0" />
            <span>Need immediate technical assistance? Call direct helpdesk: <strong>+91 86867 55610 / 90301 31800</strong></span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3 bg-amber-400 hover:bg-amber-500 text-stone-950 font-extrabold text-sm rounded-xl shadow-md transition flex items-center justify-center gap-2"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
            <button
              onClick={() => {
                setSubmitted(false);
                setModel('');
                setProblemDescription('');
                setCustomerName('');
                setCustomerPhone('');
                setPickupAddress('');
              }}
              className="w-full sm:w-auto px-5 py-3 bg-amber-100 hover:bg-amber-200 text-stone-800 font-bold text-sm rounded-xl transition"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-[#fffbeb] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-xs font-bold text-amber-900 uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
            Official Service Booking
          </span>
          <h1 className="text-3xl font-black text-stone-900 mt-3 tracking-tight">
            Schedule a Diagnostic or Repair
          </h1>
          <p className="text-sm text-stone-600 mt-2">
            Walk in to #250, Chenoy Trade Center, Parklane or request doorstep pickup. We will contact you to confirm details.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-amber-200 shadow-md p-6 sm:p-8 space-y-8">
          {/* Section 1: Service Mode */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900 mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-amber-400 text-stone-950 font-black flex items-center justify-center text-xs">1</span>
              Choose Service Mode
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label 
                className={`flex items-start gap-3.5 p-4 rounded-xl border-2 cursor-pointer transition ${
                  serviceType === 'WALK_IN'
                    ? 'border-amber-500 bg-amber-50/70 text-stone-900'
                    : 'border-stone-200 hover:border-amber-300'
                }`}
              >
                <input
                  type="radio"
                  name="serviceType"
                  checked={serviceType === 'WALK_IN'}
                  onChange={() => setServiceType('WALK_IN')}
                  className="mt-1 accent-amber-500"
                />
                <div>
                  <h4 className="text-sm font-bold text-stone-900 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-amber-700" /> Walk-In to Service Center
                  </h4>
                  <p className="text-xs text-stone-600 mt-1">
                    Free 15-minute bench diagnosis while you wait at Chenoy Trade Center, Parklane.
                  </p>
                </div>
              </label>

              <label 
                className={`flex items-start gap-3.5 p-4 rounded-xl border-2 cursor-pointer transition ${
                  serviceType === 'DOORSTEP_PICKUP'
                    ? 'border-amber-500 bg-amber-50/70 text-stone-900'
                    : 'border-stone-200 hover:border-amber-300'
                }`}
              >
                <input
                  type="radio"
                  name="serviceType"
                  checked={serviceType === 'DOORSTEP_PICKUP'}
                  onChange={() => setServiceType('DOORSTEP_PICKUP')}
                  className="mt-1 accent-amber-500"
                />
                <div>
                  <h4 className="text-sm font-bold text-stone-900 flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-amber-700" /> Doorstep Pickup &amp; Delivery
                  </h4>
                  <p className="text-xs text-stone-600 mt-1">
                    Insured courier pickup from your home or office. We call you to coordinate timings.
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Section 2: Device Information */}
          <div className="pt-6 border-t border-amber-200">
            <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900 mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-amber-400 text-stone-950 font-black flex items-center justify-center text-xs">2</span>
              Device &amp; Hardware Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Device Type *
                </label>
                <select
                  value={deviceType}
                  onChange={(e) => setDeviceType(e.target.value)}
                  className="w-full text-sm font-semibold bg-[#fffbeb] border border-amber-200 text-stone-800 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                >
                  <option value="Laptop">Windows Laptop</option>
                  <option value="MacBook">Apple MacBook</option>
                  <option value="Desktop">Desktop PC</option>
                  <option value="Workstation">High-End Workstation</option>
                  <option value="All-in-One">All-in-One PC</option>
                  <option value="Server">Corporate Server</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Brand *
                </label>
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full text-sm font-semibold bg-[#fffbeb] border border-amber-200 text-stone-800 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                >
                  <option value="Dell">Dell</option>
                  <option value="HP">HP</option>
                  <option value="Lenovo">Lenovo</option>
                  <option value="Apple">Apple</option>
                  <option value="ASUS">ASUS</option>
                  <option value="Acer">Acer</option>
                  <option value="Toshiba">Toshiba</option>
                  <option value="Custom">Custom Assembled</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Model / Series (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Latitude 5440, ThinkPad T14"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full text-sm font-medium bg-[#fffbeb] border border-amber-200 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Serial Number / Service Tag (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 7X9B2K1 or printed beneath laptop"
                  value={serialNumber}
                  onChange={(e) => setSerialNumber(e.target.value)}
                  className="w-full text-sm font-medium bg-[#fffbeb] border border-amber-200 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500 uppercase"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Primary Issue / Service Needed *
                </label>
                <select
                  value={issueCategory}
                  onChange={(e) => setIssueCategory(e.target.value)}
                  className="w-full text-sm font-semibold bg-[#fffbeb] border border-amber-200 text-stone-800 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                >
                  <option value="Broken / Flickering Screen">Broken / Flickering Screen</option>
                  <option value="Motherboard Chip-Level Repair">Motherboard Chip-Level Repair (Dead / No Power)</option>
                  <option value="Battery / Power Adapter">Battery Drain / Charging Port</option>
                  <option value="Liquid Spill & Ultrasonic Cleaning">Liquid Spill / Water Damage</option>
                  <option value="SSD & RAM Speed Upgrade">SSD / RAM Speed Upgrade</option>
                  <option value="Hinge & Body Fabrication">Broken Hinge / Loose Body</option>
                  <option value="Overheating & Thermal Paste">Overheating &amp; Fan Noise</option>
                  <option value="Keyboard / Touchpad Failure">Keyboard / Touchpad Failure</option>
                  <option value="OS Boot Loop / Blue Screen (BSOD)">OS Boot Loop / Blue Screen (BSOD)</option>
                  <option value="General Diagnostics">General Comprehensive Inspection</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                Detailed Problem Description (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Describe symptoms, when it started, any LED blink codes or recent drops/spills..."
                value={problemDescription}
                onChange={(e) => setProblemDescription(e.target.value)}
                className="w-full text-sm font-medium bg-[#fffbeb] border border-amber-200 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          {/* Section 3: Contact & Address */}
          <div className="pt-6 border-t border-amber-200">
            <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900 mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-amber-400 text-stone-950 font-black flex items-center justify-center text-xs">3</span>
              Customer Contact Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Anand Varma"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full text-sm font-medium bg-[#fffbeb] border border-amber-200 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Phone Number (for Technician Callback) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 86867 55610"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full text-sm font-medium bg-[#fffbeb] border border-amber-200 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  placeholder="e.g. anand@company.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full text-sm font-medium bg-[#fffbeb] border border-amber-200 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            {serviceType === 'DOORSTEP_PICKUP' && (
              <div className="mt-4">
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Complete Doorstep Pickup Address *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Flat/House number, Building, Street, Landmark, Pincode"
                  value={pickupAddress}
                  onChange={(e) => setPickupAddress(e.target.value)}
                  className="w-full text-sm font-medium bg-[#fffbeb] border border-amber-200 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500"
                />
              </div>
            )}
          </div>

          <div className="pt-6 border-t border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-stone-600">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Free 15-Minute Diagnostic • Certified Technicians • Genuine Spares</span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-10 py-3.5 bg-amber-400 hover:bg-amber-500 active:bg-amber-600 disabled:opacity-50 text-stone-950 font-extrabold text-sm rounded-xl shadow-lg shadow-amber-500/25 transition flex items-center justify-center gap-2"
            >
              {submitting ? 'Submitting...' : 'Submit'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function BookRepairPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-stone-500">Loading service booking...</div>}>
      <BookRepairContent />
    </Suspense>
  );
}
