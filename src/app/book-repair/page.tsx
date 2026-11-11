'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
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
  ClipboardList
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
  const [createdTicketId, setCreatedTicketId] = useState<string | null>(null);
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

    if (!customerName || !customerPhone) {
      setErrorMsg('Please enter customer name and contact phone number.');
      return;
    }

    if (serviceType === 'DOORSTEP_PICKUP' && !pickupAddress) {
      setErrorMsg('Please enter complete pickup address for doorstep collection.');
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerPhone,
          customerEmail,
          serviceType,
          pickupAddress: serviceType === 'DOORSTEP_PICKUP' ? pickupAddress : undefined,
          deviceType,
          brand,
          model: model || `${brand} ${deviceType}`,
          serialNumber: serialNumber || 'Not Provided',
          issueCategory,
          problemDescription: problemDescription || `Issue with ${issueCategory}`,
          costEstimate: 0
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit service request');
      }

      setCreatedTicketId(data.id);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      setErrorMsg(message || 'An error occurred while booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (createdTicketId) {
    return (
      <div className="max-w-2xl mx-auto py-16 px-4">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 text-center">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider border border-emerald-200">
            Booking Confirmed
          </span>
          <h2 className="text-2xl font-black text-slate-900 mt-3">
            Service Request Registered!
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Your device has been booked in the Apar System repair database. Our technician will review the ticket.
          </p>

          <div className="my-6 p-5 bg-blue-50/80 rounded-xl border border-blue-200 inline-block">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">Your Ticket Tracking ID</span>
            <span className="text-3xl font-black text-blue-600 tracking-wider font-mono">{createdTicketId}</span>
          </div>

          <p className="text-xs text-slate-500 mb-6">
            A confirmation SMS/WhatsApp with job sheet reference has been queued for {customerPhone}.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => router.push(`/track-ticket?q=${createdTicketId}`)}
              className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md transition"
            >
              Track Ticket Status Now
            </button>
            <button
              onClick={() => {
                setCreatedTicketId(null);
                setModel('');
                setProblemDescription('');
              }}
              className="w-full sm:w-auto px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-xl transition"
            >
              Book Another Service
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-100 px-3 py-1 rounded-full border border-blue-200">
            Official Service Booking
          </span>
          <h1 className="text-3xl font-black text-slate-900 mt-3 tracking-tight">
            Schedule a Diagnostic or Repair
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Walk in to our certified service lab or request an insured doorstep pickup.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-8">
          {/* Section 1: Service Mode */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">1</span>
              Choose Service Mode
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label 
                className={`flex items-start gap-3.5 p-4 rounded-xl border-2 cursor-pointer transition ${
                  serviceType === 'WALK_IN'
                    ? 'border-blue-600 bg-blue-50/40 text-blue-900'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="serviceType"
                  checked={serviceType === 'WALK_IN'}
                  onChange={() => setServiceType('WALK_IN')}
                  className="mt-1 text-blue-600"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-blue-600" /> Walk-In to Service Center
                  </h4>
                  <p className="text-xs text-slate-600 mt-1">
                    Free instant 15-minute bench diagnosis while you wait. Central Tech Hub location.
                  </p>
                </div>
              </label>

              <label 
                className={`flex items-start gap-3.5 p-4 rounded-xl border-2 cursor-pointer transition ${
                  serviceType === 'DOORSTEP_PICKUP'
                    ? 'border-blue-600 bg-blue-50/40 text-blue-900'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="serviceType"
                  checked={serviceType === 'DOORSTEP_PICKUP'}
                  onChange={() => setServiceType('DOORSTEP_PICKUP')}
                  className="mt-1 text-blue-600"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-blue-600" /> Doorstep Pickup & Delivery
                  </h4>
                  <p className="text-xs text-slate-600 mt-1">
                    Insured courier pickup from your home or office. Live status updates.
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Section 2: Device Information */}
          <div className="pt-6 border-t border-slate-200">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">2</span>
              Device & Hardware Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Device Type *
                </label>
                <select
                  value={deviceType}
                  onChange={(e) => setDeviceType(e.target.value)}
                  className="w-full text-sm font-semibold bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-600"
                >
                  <option value="Laptop">Windows Laptop</option>
                  <option value="MacBook">Apple MacBook (Air / Pro)</option>
                  <option value="Desktop">Desktop Tower / PC</option>
                  <option value="All-in-One">All-in-One PC (Dell / HP / iMac)</option>
                  <option value="Workstation">Dedicated Workstation</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Brand *
                </label>
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full text-sm font-semibold bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-600"
                >
                  <option value="Dell">Dell</option>
                  <option value="HP">HP</option>
                  <option value="Lenovo">Lenovo</option>
                  <option value="Apple">Apple</option>
                  <option value="ASUS">ASUS</option>
                  <option value="Acer">Acer</option>
                  <option value="MSI">MSI</option>
                  <option value="Custom">Custom Built</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Model / Series
                </label>
                <input
                  type="text"
                  placeholder="e.g. Latitude 5440, ThinkPad T14"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full text-sm font-medium bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Primary Issue Category *
                </label>
                <select
                  value={issueCategory}
                  onChange={(e) => setIssueCategory(e.target.value)}
                  className="w-full text-sm font-semibold bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-600"
                >
                  <option value="Motherboard Chip-Level Repair">Motherboard Chip-Level Repair (Dead / No Power)</option>
                  <option value="Broken / Flickering Screen">Broken / Flickering Screen Replacement</option>
                  <option value="Liquid Spill & Ultrasonic Cleaning">Liquid / Coffee Spill Treatment</option>
                  <option value="SSD & RAM Speed Upgrade">SSD & RAM Speed Upgrade</option>
                  <option value="Battery / Power Adapter">Battery Backup / Charging Port Fault</option>
                  <option value="Hinge & Body Fabrication">Hinge Repair / Body Base Fabrication</option>
                  <option value="Overheating & Thermal Paste">Overheating / Fan Noise / Thermal Service</option>
                  <option value="Data Recovery & OS Fix">Data Recovery / OS Crashing</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Serial Number / Service Tag (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 7XG89Q2"
                  value={serialNumber}
                  onChange={(e) => setSerialNumber(e.target.value)}
                  className="w-full text-sm font-medium bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Describe the Fault in Detail
              </label>
              <textarea
                rows={3}
                placeholder="Describe what happened: e.g., laptop doesn't power on after charger sparked, or screen shows white lines after impact..."
                value={problemDescription}
                onChange={(e) => setProblemDescription(e.target.value)}
                className="w-full text-sm font-medium bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          {/* Section 3: Contact & Address */}
          <div className="pt-6 border-t border-slate-200">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">3</span>
              Customer Contact Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Anand Varma"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full text-sm font-medium bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Phone Number (for SMS & Tracking) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 98200 12345"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full text-sm font-medium bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="e.g. anand@company.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full text-sm font-medium bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            {serviceType === 'DOORSTEP_PICKUP' && (
              <div className="mt-4">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Complete Doorstep Pickup Address *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Flat/House number, Building, Street, Landmark, Pincode"
                  value={pickupAddress}
                  onChange={(e) => setPickupAddress(e.target.value)}
                  className="w-full text-sm font-medium bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-600"
                />
              </div>
            )}
          </div>

          <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Free 15-Minute Diagnostic • Written Warranty Guaranteed</span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-500/25 transition flex items-center justify-center gap-2"
            >
              {submitting ? 'Generating Ticket...' : 'Confirm & Generate Ticket'}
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
    <Suspense fallback={<div className="py-20 text-center text-slate-500">Loading service booking...</div>}>
      <BookRepairContent />
    </Suspense>
  );
}
