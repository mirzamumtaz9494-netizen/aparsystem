'use client';

import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  CircuitBoard, 
  MemoryStick, 
  Layers, 
  HardDrive, 
  Zap, 
  Box, 
  Fan, 
  CheckCircle2, 
  AlertTriangle, 
  Trash2, 
  Printer, 
  Send,
  ShieldCheck,
  Sparkles,
  RotateCcw
} from 'lucide-react';
import { PCPart } from '@/lib/types';

interface BuildPreset {
  id: string;
  label: string;
  subtitle: string;
  parts: Record<PCPart['type'], string>;
}

const BUILD_PRESETS: BuildPreset[] = [
  {
    id: 'basic-office',
    label: 'Basic Home / Office (8GB RAM)',
    subtitle: 'Tally, Billing, Browsing & MS Office',
    parts: {
      cpu: 'cpu-basic-i3',
      motherboard: 'mb-basic-h610',
      ram: 'ram-basic-8d4',
      gpu: 'gpu-basic-igpu',
      storage: 'storage-basic-256',
      psu: 'psu-basic-450',
      case: 'case-basic-office',
      cooler: 'cooler-basic-stock'
    }
  },
  {
    id: 'business-pro',
    label: 'Business / Coding (16GB RAM)',
    subtitle: 'Multi-tab Productivity & Software Dev',
    parts: {
      cpu: 'cpu-basic-i5',
      motherboard: 'mb-basic-h610',
      ram: 'ram-basic-16d4',
      gpu: 'gpu-basic-igpu',
      storage: 'storage-basic-500',
      psu: 'psu-basic-550',
      case: 'case-entry-mesh',
      cooler: 'cooler-basic-stock'
    }
  },
  {
    id: 'gaming-creator',
    label: 'Gaming & Editing (32GB RAM)',
    subtitle: '1080p / 1440p Gaming & Adobe Premiere',
    parts: {
      cpu: 'cpu-1',
      motherboard: 'mb-1',
      ram: 'ram-1',
      gpu: 'gpu-1',
      storage: 'storage-1',
      psu: 'psu-1',
      case: 'case-1',
      cooler: 'cooler-1'
    }
  },
  {
    id: 'workstation-4k',
    label: '4K / AI Workstation (64GB RAM)',
    subtitle: '3D Rendering, CAD & Local AI Models',
    parts: {
      cpu: 'cpu-4',
      motherboard: 'mb-3',
      ram: 'ram-2',
      gpu: 'gpu-3',
      storage: 'storage-2',
      psu: 'psu-2',
      case: 'case-2',
      cooler: 'cooler-2'
    }
  }
];

export default function PCBuilderPage() {
  const [parts, setParts] = useState<PCPart[]>([]);
  const [loading, setLoading] = useState(true);
  const [activePreset, setActivePreset] = useState<string>('basic-office');

  // Selected Parts
  const [selectedCPU, setSelectedCPU] = useState<PCPart | null>(null);
  const [selectedMB, setSelectedMB] = useState<PCPart | null>(null);
  const [selectedRAM, setSelectedRAM] = useState<PCPart | null>(null);
  const [selectedGPU, setSelectedGPU] = useState<PCPart | null>(null);
  const [selectedStorage, setSelectedStorage] = useState<PCPart | null>(null);
  const [selectedPSU, setSelectedPSU] = useState<PCPart | null>(null);
  const [selectedCase, setSelectedCase] = useState<PCPart | null>(null);
  const [selectedCooler, setSelectedCooler] = useState<PCPart | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const applyPreset = (presetId: string, allParts: PCPart[]) => {
    const preset = BUILD_PRESETS.find(p => p.id === presetId);
    if (!preset) return;
    setActivePreset(presetId);
    setSelectedCPU(allParts.find(p => p.id === preset.parts.cpu) || null);
    setSelectedMB(allParts.find(p => p.id === preset.parts.motherboard) || null);
    setSelectedRAM(allParts.find(p => p.id === preset.parts.ram) || null);
    setSelectedGPU(allParts.find(p => p.id === preset.parts.gpu) || null);
    setSelectedStorage(allParts.find(p => p.id === preset.parts.storage) || null);
    setSelectedPSU(allParts.find(p => p.id === preset.parts.psu) || null);
    setSelectedCase(allParts.find(p => p.id === preset.parts.case) || null);
    setSelectedCooler(allParts.find(p => p.id === preset.parts.cooler) || null);
  };

  const clearBuild = () => {
    setActivePreset('custom');
    setSelectedCPU(null);
    setSelectedMB(null);
    setSelectedRAM(null);
    setSelectedGPU(null);
    setSelectedStorage(null);
    setSelectedPSU(null);
    setSelectedCase(null);
    setSelectedCooler(null);
  };

  useEffect(() => {
    async function loadParts() {
      try {
        const res = await fetch('/api/pc-parts');
        const data: PCPart[] = await res.json();
        setParts(data);
        // Start from Basics (8GB RAM Home / Office build)
        applyPreset('basic-office', data);
      } catch (err) {
        console.error('Failed to load PC parts', err);
      } finally {
        setLoading(false);
      }
    }
    loadParts();
  }, []);

  const getPartsByType = (type: PCPart['type']) => parts.filter(p => p.type === type);

  const categories = [
    { type: 'cpu' as const, title: 'Processor (CPU)', icon: Cpu, selected: selectedCPU, setFn: setSelectedCPU },
    { type: 'motherboard' as const, title: 'Motherboard', icon: CircuitBoard, selected: selectedMB, setFn: setSelectedMB },
    { type: 'ram' as const, title: 'Memory (RAM)', icon: MemoryStick, selected: selectedRAM, setFn: setSelectedRAM },
    { type: 'gpu' as const, title: 'Graphics Card (GPU)', icon: Layers, selected: selectedGPU, setFn: setSelectedGPU },
    { type: 'storage' as const, title: 'NVMe Solid State Drive', icon: HardDrive, selected: selectedStorage, setFn: setSelectedStorage },
    { type: 'psu' as const, title: 'Power Supply Unit (PSU)', icon: Zap, selected: selectedPSU, setFn: setSelectedPSU },
    { type: 'case' as const, title: 'Cabinet / Chassis', icon: Box, selected: selectedCase, setFn: setSelectedCase },
    { type: 'cooler' as const, title: 'CPU Cooler', icon: Fan, selected: selectedCooler, setFn: setSelectedCooler }
  ];

  // Total Calculation
  const selectedList = [
    selectedCPU,
    selectedMB,
    selectedRAM,
    selectedGPU,
    selectedStorage,
    selectedPSU,
    selectedCase,
    selectedCooler
  ].filter(Boolean) as PCPart[];

  const totalPrice = selectedList.reduce((acc, part) => acc + part.price, 0);

  // Estimated Power Consumption (Watts)
  const estimatedWatts =
    50 + // motherboard & fans baseline
    (selectedCPU ? selectedCPU.wattage : 0) +
    (selectedGPU ? selectedGPU.wattage : 0) +
    (selectedRAM ? selectedRAM.wattage : 0) +
    (selectedStorage ? selectedStorage.wattage : 0) +
    (selectedCooler ? selectedCooler.wattage : 0);

  const psuWattage = selectedPSU ? selectedPSU.wattage : 0;
  const isPowerSufficient = psuWattage >= estimatedWatts + 100;

  // Compatibility Checks
  const socketMismatch = selectedCPU && selectedMB && selectedCPU.socket !== selectedMB.socket;
  const memoryMismatch =
    selectedMB?.memoryType &&
    selectedRAM?.memoryType &&
    selectedMB.memoryType !== selectedRAM.memoryType;

  const handleSendBuild = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!customerPhone.trim()) {
      setErrorMsg('Please enter your phone number so our build technician can get in touch.');
      return;
    }

    if (selectedList.length === 0) {
      setErrorMsg('Please select at least one component before submitting your build.');
      return;
    }

    setSubmitting(true);
    try {
      const payloadParts = categories
        .filter(c => c.selected)
        .map(c => ({
          category: c.title,
          name: c.selected!.name,
          brand: c.selected!.brand,
          price: c.selected!.price
        }));

      const res = await fetch('/api/pc-builds', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerName.trim() || 'Customer',
          customerPhone: customerPhone.trim(),
          customerEmail: customerEmail.trim() || undefined,
          parts: payloadParts,
          totalPrice,
          estimatedWatts
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit PC build request');
      }

      setSubmittedOrder(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      setErrorMsg(message || 'Error sending build request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-12 bg-[#fdf6f2] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold text-[#9e3b23] uppercase tracking-widest bg-[#fdf0eb] px-3 py-1 rounded-full border border-[#f0cfc3]">
            Apar Custom Lab
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-stone-900 mt-3 tracking-tight">
            Interactive Custom PC Configurator
          </h1>
          <p className="text-sm text-stone-600 mt-2">
            Start from a basic 8GB RAM office desktop or configure up to a 4K AI workstation with live compatibility checks.
          </p>
        </div>

        {/* Quick Start Presets (Basic -> Pro) */}
        <div className="mb-8 bg-white rounded-2xl border border-[#ead8cf] p-4 sm:p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-700">
              <Sparkles className="w-4 h-4 text-[#b94a2f]" />
              <span>Quick Start Presets (Choose Tier or Customize Below)</span>
            </div>
            <button
              type="button"
              onClick={clearBuild}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-800 self-start sm:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear All Parts
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {BUILD_PRESETS.map((preset) => {
              const isActive = activePreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  disabled={loading}
                  onClick={() => applyPreset(preset.id, parts)}
                  className={`text-left p-3.5 rounded-xl border transition ${
                    isActive
                      ? 'border-[#b94a2f] bg-[#fdf0eb]/80 ring-1 ring-[#b94a2f]'
                      : 'border-[#ead8cf] bg-[#fdf6f2]/60 hover:border-[#b94a2f]/60 hover:bg-white'
                  }`}
                >
                  <div className="text-xs font-extrabold text-stone-900">{preset.label}</div>
                  <div className="text-[11px] text-stone-500 mt-0.5">{preset.subtitle}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Component Pickers (8 Cols) */}
          <div className="lg:col-span-8 space-y-4">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const available = getPartsByType(cat.type);
              const selected = cat.selected;

              return (
                <div
                  key={cat.type}
                  className="bg-white rounded-2xl border border-[#ead8cf] p-5 shadow-xs transition hover:border-[#b94a2f]/50"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#fdf0eb] text-[#b94a2f] flex items-center justify-center font-bold">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-stone-900">{cat.title}</h3>
                    </div>

                    {selected && (
                      <button
                        type="button"
                        onClick={() => {
                          setActivePreset('custom');
                          cat.setFn(null);
                        }}
                        className="text-[11px] text-red-500 hover:text-red-700 flex items-center gap-1 font-semibold"
                      >
                        <Trash2 className="w-3 h-3" /> Remove
                      </button>
                    )}
                  </div>

                  {/* Dropdown Selector */}
                  <select
                    value={selected?.id || ''}
                    disabled={loading}
                    onChange={(e) => {
                      setActivePreset('custom');
                      const found = available.find(p => p.id === e.target.value);
                      cat.setFn(found || null);
                    }}
                    className="w-full text-sm font-semibold bg-[#fdf6f2] border border-[#ead8cf] text-stone-800 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#b94a2f] focus:bg-white"
                  >
                    <option value="">-- Choose {cat.title} --</option>
                    {available.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.brand} - {item.name} | {item.price === 0 ? 'Included (₹0)' : `₹${item.price.toLocaleString('en-IN')}`}
                      </option>
                    ))}
                  </select>

                  {/* Selected Card Preview */}
                  {selected && (
                    <div className="mt-3 p-3 bg-[#fdf0eb]/60 rounded-xl border border-[#f0cfc3] flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-stone-800">{selected.name}</span>
                        <p className="text-stone-500 text-[11px] mt-0.5">{selected.specDetails}</p>
                      </div>
                      <div className="text-right shrink-0 ml-4">
                        <span className="font-black text-[#b94a2f] text-sm">
                          {selected.price === 0 ? 'Included' : `₹${selected.price.toLocaleString('en-IN')}`}
                        </span>
                        {selected.wattage > 0 && (
                          <span className="block text-[10px] text-stone-400">~{selected.wattage}W</span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Build Summary & Live Calculation (4 Cols) */}
          <div className="lg:col-span-4 sticky top-28 space-y-4">
            <div className="bg-white rounded-2xl border border-[#ead8cf] shadow-xl p-6">
              <h3 className="text-base font-bold text-stone-900 pb-3 border-b border-stone-100">
                Build Summary &amp; Estimate
              </h3>

              {/* Warnings / Compatibility Alerts */}
              {socketMismatch && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                  <div>
                    <strong className="block">Socket Incompatibility Detected!</strong>
                    <span>CPU requires socket <strong>{selectedCPU?.socket}</strong> while Motherboard has <strong>{selectedMB?.socket}</strong>.</span>
                  </div>
                </div>
              )}

              {memoryMismatch && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                  <div>
                    <strong className="block">RAM Type Mismatch!</strong>
                    <span>Motherboard supports <strong>{selectedMB?.memoryType}</strong>, while selected RAM is <strong>{selectedRAM?.memoryType}</strong>.</span>
                  </div>
                </div>
              )}

              {selectedPSU && !isPowerSufficient && (
                <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                  <div>
                    <strong className="block">PSU Headroom Low</strong>
                    <span>Your rig draws ~{estimatedWatts}W. We recommend at least a <strong>{estimatedWatts + 150}W PSU</strong> for safe peak surges.</span>
                  </div>
                </div>
              )}

              {/* Power Consumption Meter */}
              <div className="mt-5 p-4 bg-[#fdf6f2] rounded-xl border border-[#ead8cf]">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-stone-600 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-amber-500" /> Est. Peak Draw
                  </span>
                  <span className="font-bold text-stone-900">{estimatedWatts} Watts</span>
                </div>
                <div className="w-full bg-[#ead8cf] h-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-500 ${
                      !isPowerSufficient && selectedPSU ? 'bg-amber-500' : 'bg-[#b94a2f]'
                    }`}
                    style={{ width: `${Math.min(100, (estimatedWatts / (psuWattage || 850)) * 100)}%` }}
                  ></div>
                </div>
                <span className="text-[10px] text-stone-400 mt-1 block">
                  Power Supply Selected: {psuWattage > 0 ? `${psuWattage}W` : 'Not Selected'}
                </span>
              </div>

              {/* Itemized Parts Mini-List */}
              <div className="mt-5 space-y-2 border-t border-stone-100 pt-4 max-h-48 overflow-y-auto pr-1">
                {selectedList.length === 0 ? (
                  <p className="text-xs text-stone-400 text-center py-2">Select parts from the left or choose a preset above.</p>
                ) : (
                  selectedList.map((part) => (
                    <div key={part.id} className="flex justify-between items-center text-xs">
                      <span className="text-stone-600 truncate max-w-[180px]">{part.name}</span>
                      <span className="font-bold text-stone-900">
                        {part.price === 0 ? '₹0' : `₹${part.price.toLocaleString('en-IN')}`}
                      </span>
                    </div>
                  ))
                )}
              </div>

              {/* Total Calculation */}
              <div className="mt-6 pt-4 border-t border-stone-200">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Estimated Total</span>
                  <div className="text-right">
                    <span className="text-2xl font-black text-[#b94a2f]">
                      ₹{totalPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="block text-[10px] text-stone-400">Includes 18% GST + Professional Assembly</span>
                  </div>
                </div>
              </div>

              {/* Assembly Assurance */}
              <div className="mt-4 p-3 bg-emerald-50 rounded-xl border border-emerald-100 text-[11px] text-emerald-800 space-y-1">
                <div className="flex items-center gap-1.5 font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Free Apar Build Package Included:</span>
                </div>
                <p>• Clean cable management • 24hr burn-in stress test • Windows trial &amp; BIOS update • 3-Year Lab Warranty</p>
              </div>

              {/* Order Submission Form */}
              {submittedOrder ? (
                <div className="mt-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                  <h4 className="text-sm font-bold text-stone-900">Build Request Submitted!</h4>
                  <p className="text-xs text-stone-600 mt-1">
                    Our team will contact you soon at {customerPhone} with final quotation and component availability.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedOrder(false)}
                    className="mt-3 px-4 py-1.5 bg-emerald-600 text-white text-xs font-bold rounded-lg"
                  >
                    Modify / Submit Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSendBuild} className="mt-6 space-y-3">
                  {errorMsg && (
                    <div className="p-2.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
                      {errorMsg}
                    </div>
                  )}
                  <input
                    type="text"
                    placeholder="Your Full Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full text-xs font-medium bg-[#fdf6f2] border border-[#ead8cf] rounded-lg p-2.5 focus:ring-2 focus:ring-[#b94a2f]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number for Quotation *"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full text-xs font-medium bg-[#fdf6f2] border border-[#ead8cf] rounded-lg p-2.5 focus:ring-2 focus:ring-[#b94a2f]"
                  />
                  <input
                    type="email"
                    placeholder="Email Address (Optional)"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full text-xs font-medium bg-[#fdf6f2] border border-[#ead8cf] rounded-lg p-2.5 focus:ring-2 focus:ring-[#b94a2f]"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 bg-[#b94a2f] hover:bg-[#9e3b23] active:bg-[#832f1b] disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {submitting ? 'Submitting...' : 'Send Build to Technician'}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="w-full py-2.5 bg-[#f7ebe4] hover:bg-[#ead8cf] text-stone-700 font-bold text-xs rounded-xl transition flex items-center justify-center gap-2"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Print Configuration Sheet
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
