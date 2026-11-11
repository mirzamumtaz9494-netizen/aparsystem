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
  Check
} from 'lucide-react';
import { PCPart } from '@/lib/types';

export default function PCBuilderPage() {
  const [parts, setParts] = useState<PCPart[]>([]);
  const [loading, setLoading] = useState(true);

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
  const [submittedOrder, setSubmittedOrder] = useState(false);

  useEffect(() => {
    async function loadParts() {
      try {
        const res = await fetch('/api/pc-parts');
        const data = await res.json();
        setParts(data);

        // Pre-select a default balanced build for instant user gratification
        const defaultCPU = data.find((p: PCPart) => p.id === 'cpu-1');
        const defaultMB = data.find((p: PCPart) => p.id === 'mb-1');
        const defaultRAM = data.find((p: PCPart) => p.id === 'ram-1');
        const defaultGPU = data.find((p: PCPart) => p.id === 'gpu-1');
        const defaultStorage = data.find((p: PCPart) => p.id === 'storage-1');
        const defaultPSU = data.find((p: PCPart) => p.id === 'psu-1');
        const defaultCase = data.find((p: PCPart) => p.id === 'case-1');
        const defaultCooler = data.find((p: PCPart) => p.id === 'cooler-1');

        if (defaultCPU) setSelectedCPU(defaultCPU);
        if (defaultMB) setSelectedMB(defaultMB);
        if (defaultRAM) setSelectedRAM(defaultRAM);
        if (defaultGPU) setSelectedGPU(defaultGPU);
        if (defaultStorage) setSelectedStorage(defaultStorage);
        if (defaultPSU) setSelectedPSU(defaultPSU);
        if (defaultCase) setSelectedCase(defaultCase);
        if (defaultCooler) setSelectedCooler(defaultCooler);
      } catch (err) {
        console.error('Failed to load PC parts', err);
      } finally {
        setLoading(false);
      }
    }
    loadParts();
  }, []);

  const getPartsByType = (type: PCPart['type']) => parts.filter(p => p.type === type);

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
  const estimatedWatts = 75 + // motherboard & fans baseline
    (selectedCPU ? selectedCPU.wattage : 0) +
    (selectedGPU ? selectedGPU.wattage : 0) +
    (selectedRAM ? selectedRAM.wattage : 0) +
    (selectedStorage ? selectedStorage.wattage : 0) +
    (selectedCooler ? selectedCooler.wattage : 0);

  const psuWattage = selectedPSU ? selectedPSU.wattage : 0;
  const isPowerSufficient = psuWattage >= estimatedWatts + 100; // 100W headroom recommended

  // Socket Compatibility Check
  const socketMismatch = selectedCPU && selectedMB && selectedCPU.socket !== selectedMB.socket;

  const handleSendBuild = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerPhone) {
      alert('Please enter your phone number so our build technician can get in touch.');
      return;
    }
    setSubmittedOrder(true);
  };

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

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-100 px-3 py-1 rounded-full border border-blue-200">
            Apar Custom Lab
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3 tracking-tight">
            Interactive Custom PC Configurator
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Configure your dream gaming rig or 4K workstation with live component compatibility checks and 24-hr stress testing certification.
          </p>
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
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs transition hover:border-slate-300"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900">{cat.title}</h3>
                    </div>

                    {selected && (
                      <button
                        onClick={() => cat.setFn(null)}
                        className="text-[11px] text-red-500 hover:text-red-700 flex items-center gap-1 font-semibold"
                      >
                        <Trash2 className="w-3 h-3" /> Remove
                      </button>
                    )}
                  </div>

                  {/* Dropdown Selector */}
                  <select
                    value={selected?.id || ''}
                    onChange={(e) => {
                      const found = available.find(p => p.id === e.target.value);
                      cat.setFn(found || null);
                    }}
                    className="w-full text-sm font-semibold bg-slate-50 border border-slate-200 text-slate-800 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
                  >
                    <option value="">-- Choose {cat.title} --</option>
                    {available.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.brand} - {item.name} | ₹{item.price.toLocaleString('en-IN')}
                      </option>
                    ))}
                  </select>

                  {/* Selected Card Preview */}
                  {selected && (
                    <div className="mt-3 p-3 bg-blue-50/50 rounded-xl border border-blue-100 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-slate-800">{selected.name}</span>
                        <p className="text-slate-500 text-[11px] mt-0.5">{selected.specDetails}</p>
                      </div>
                      <div className="text-right shrink-0 ml-4">
                        <span className="font-black text-blue-600 text-sm">
                          ₹{selected.price.toLocaleString('en-IN')}
                        </span>
                        {selected.wattage > 0 && (
                          <span className="block text-[10px] text-slate-400">~{selected.wattage}W</span>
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
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6">
              <h3 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
                Build Summary & Estimate
              </h3>

              {/* Warnings / Compatibility Alert */}
              {socketMismatch && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                  <div>
                    <strong className="block">Socket Incompatibility Detected!</strong>
                    <span>CPU requires socket <strong>{selectedCPU?.socket}</strong> while Motherboard has <strong>{selectedMB?.socket}</strong>.</span>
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
              <div className="mt-5 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-600 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-amber-500" /> Est. Peak Draw
                  </span>
                  <span className="font-bold text-slate-900">{estimatedWatts} Watts</span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-500 ${
                      !isPowerSufficient && selectedPSU ? 'bg-amber-500' : 'bg-blue-600'
                    }`}
                    style={{ width: `${Math.min(100, (estimatedWatts / (psuWattage || 850)) * 100)}%` }}
                  ></div>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Power Supply Selected: {psuWattage > 0 ? `${psuWattage}W 80+ Gold` : 'Not Selected'}
                </span>
              </div>

              {/* Itemized Parts Mini-List */}
              <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 max-h-48 overflow-y-auto pr-1">
                {selectedList.map((part) => (
                  <div key={part.id} className="flex justify-between items-center text-xs">
                    <span className="text-slate-600 truncate max-w-[180px]">{part.name}</span>
                    <span className="font-bold text-slate-900">₹{part.price.toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>

              {/* Total Calculation */}
              <div className="mt-6 pt-4 border-t border-slate-200">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Estimated Total</span>
                  <div className="text-right">
                    <span className="text-2xl font-black text-blue-600">
                      ₹{totalPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="block text-[10px] text-slate-400">Includes 18% GST + Professional Assembly</span>
                  </div>
                </div>
              </div>

              {/* Assembly Assurance */}
              <div className="mt-4 p-3 bg-emerald-50 rounded-xl border border-emerald-100 text-[11px] text-emerald-800 space-y-1">
                <div className="flex items-center gap-1.5 font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Free Apar Build Package Included:</span>
                </div>
                <p>• Clean laser cable management • 24hr MemTest & FurMark stress test • Windows 11 trial & BIOS update • 3-Year Lab Warranty</p>
              </div>

              {/* Order Submission Form */}
              {submittedOrder ? (
                <div className="mt-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                  <h4 className="text-sm font-bold text-slate-900">Build Request Submitted!</h4>
                  <p className="text-xs text-slate-600 mt-1">
                    Our lead assembly technician will contact you at {customerPhone} with final quotation and component delivery timeline.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSendBuild} className="mt-6 space-y-3">
                  <input
                    type="text"
                    placeholder="Your Full Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg p-2.5"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number for Quotation *"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg p-2.5"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send Build to Technician
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition flex items-center justify-center gap-2"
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
