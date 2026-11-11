'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  Search, 
  Clock, 
  CheckCircle2, 
  Circle, 
  Wrench, 
  Laptop, 
  User, 
  Phone, 
  AlertCircle, 
  Printer, 
  MessageSquare,
  ShieldCheck,
  FileText
} from 'lucide-react';
import { RepairTicket, RepairStatus } from '@/lib/types';

const STATUS_CONFIG: Record<RepairStatus, { label: string; color: string; bg: string; border: string }> = {
  CHECKED_IN: { label: 'Device Received & Checked In', color: 'text-slate-800', bg: 'bg-slate-100', border: 'border-slate-300' },
  DIAGNOSIS: { label: 'Hardware Diagnostic in Progress', color: 'text-amber-800', bg: 'bg-amber-50', border: 'border-amber-300' },
  WAITING_APPROVAL: { label: 'Awaiting Customer Approval', color: 'text-purple-800', bg: 'bg-purple-50', border: 'border-purple-300' },
  REPAIRING: { label: 'Chip-Level Repair Underway', color: 'text-blue-800', bg: 'bg-blue-50', border: 'border-blue-300' },
  QC_TESTING: { label: 'Quality Control & Burn-In Testing', color: 'text-indigo-800', bg: 'bg-indigo-50', border: 'border-indigo-300' },
  READY_FOR_DELIVERY: { label: 'Ready for Pickup / Handover', color: 'text-emerald-800', bg: 'bg-emerald-50', border: 'border-emerald-300' },
  DELIVERED: { label: 'Device Delivered & Warranty Active', color: 'text-slate-900', bg: 'bg-slate-200', border: 'border-slate-400' }
};

function TrackTicketContent() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState('');
  const [ticket, setTicket] = useState<RepairTicket | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchTicket = async (ticketId: string) => {
    if (!ticketId.trim()) return;
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch(`/api/tickets?q=${encodeURIComponent(ticketId.trim())}`);
      if (!res.ok) {
        throw new Error('Ticket not found. Please verify the ID or contact helpdesk.');
      }
      const data = await res.json();
      setTicket(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      setErrorMsg(message);
      setTicket(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) {
      setQuery(q);
      fetchTicket(q);
    } else {
      // Default load sample ticket for immediate preview
      fetchTicket('APAR-7841');
      setQuery('APAR-7841');
    }
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchTicket(query);
  };

  const statusMeta = ticket ? STATUS_CONFIG[ticket.currentStatus] : null;

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-100 px-3 py-1 rounded-full border border-blue-200">
            Real-Time Service Tracking
          </span>
          <h1 className="text-3xl font-black text-slate-900 mt-3 tracking-tight">
            Track Repair Ticket Status
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Live updates directly from the Apar System technical workbench.
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-4 mb-6">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Enter Ticket ID (e.g. APAR-7841) or Mobile Number"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 text-white font-bold text-sm rounded-xl shadow-md transition flex items-center justify-center gap-2"
            >
              {loading ? 'Searching...' : 'Track Ticket'}
            </button>
          </form>

          {/* Quick Demo Buttons */}
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2 flex-wrap text-xs text-slate-500">
            <span className="font-semibold text-slate-700">Quick Test Tickets:</span>
            <button
              type="button"
              onClick={() => { setQuery('APAR-7841'); fetchTicket('APAR-7841'); }}
              className="px-2.5 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 rounded-md font-mono text-[11px] font-bold border border-slate-200"
            >
              APAR-7841 (Chip-Level Repair)
            </button>
            <button
              type="button"
              onClick={() => { setQuery('APAR-8293'); fetchTicket('APAR-8293'); }}
              className="px-2.5 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 rounded-md font-mono text-[11px] font-bold border border-slate-200"
            >
              APAR-8293 (Liquid Spill Diagnosis)
            </button>
            <button
              type="button"
              onClick={() => { setQuery('APAR-9104'); fetchTicket('APAR-9104'); }}
              className="px-2.5 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 rounded-md font-mono text-[11px] font-bold border border-slate-200"
            >
              APAR-9104 (Ready for Handover)
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2 mb-6">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Ticket Details View */}
        {ticket && statusMeta && (
          <div className="space-y-6">
            {/* Header Card */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-wider font-mono">
                      {ticket.id}
                    </span>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${statusMeta.bg} ${statusMeta.color} ${statusMeta.border}`}>
                      {statusMeta.label}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Booked on: {new Date(ticket.createdAt).toLocaleDateString('en-IN', { dateStyle: 'long' })} • Mode: {ticket.serviceType === 'WALK_IN' ? 'Walk-in Hub' : 'Doorstep Pickup'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-200 transition"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Print Job Sheet
                  </button>
                  <a
                    href={`https://wa.me/919820012345?text=Hello%20Apar%20System,%20inquiring%20about%20my%20repair%20ticket%20${ticket.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Ask Technician
                  </a>
                </div>
              </div>

              {/* Hardware Summary Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 text-xs">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-500 font-semibold uppercase tracking-wider block">Device & Model</span>
                  <p className="font-bold text-slate-900 text-sm mt-0.5">{ticket.brand} {ticket.model}</p>
                  <p className="text-slate-500 text-[11px]">S/N: {ticket.serialNumber || 'N/A'}</p>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-500 font-semibold uppercase tracking-wider block">Assigned Engineer</span>
                  <p className="font-bold text-slate-900 text-sm mt-0.5">{ticket.technicianAssigned}</p>
                  <p className="text-slate-500 text-[11px]">Lab Station #3</p>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-500 font-semibold uppercase tracking-wider block">Cost Estimate</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="font-black text-blue-600 text-base">₹{ticket.costEstimate.toLocaleString('en-IN')}</span>
                    {ticket.advancePaid > 0 && (
                      <span className="text-slate-500 text-[11px]">(Adv Paid: ₹{ticket.advancePaid})</span>
                    )}
                  </div>
                  <p className="text-emerald-600 text-[11px] font-semibold">90-Day Warranty Included</p>
                </div>
              </div>

              {/* Technician Diagnostic Notes */}
              {ticket.technicianNotes && (
                <div className="mt-5 p-4 bg-blue-50/60 rounded-xl border border-blue-100">
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-800 uppercase tracking-wider mb-1">
                    <FileText className="w-3.5 h-3.5 text-blue-600" />
                    Bench Diagnostics & Engineer Log
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-mono">
                    {ticket.technicianNotes}
                  </p>
                </div>
              )}
            </div>

            {/* Stepper Timeline Card */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 sm:p-7">
              <h3 className="text-base font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                Repair Progress Milestones
              </h3>

              <div className="relative pl-6 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                {ticket.timeline.map((step, idx) => (
                  <div key={idx} className="relative flex items-start gap-4">
                    {step.completed ? (
                      <div className="absolute -left-6 w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center ring-4 ring-white shadow-xs">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                    ) : (
                      <div className="absolute -left-6 w-6 h-6 rounded-full bg-slate-100 border-2 border-slate-300 flex items-center justify-center ring-4 ring-white">
                        <Circle className="w-2.5 h-2.5 text-slate-400" />
                      </div>
                    )}

                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <h4 className={`text-sm font-bold ${step.completed ? 'text-slate-900' : 'text-slate-400'}`}>
                          {step.title}
                        </h4>
                        <span className={`text-[11px] font-mono ${step.completed ? 'text-slate-500' : 'text-slate-400'}`}>
                          {step.timestamp}
                        </span>
                      </div>
                      <p className={`text-xs mt-1 ${step.completed ? 'text-slate-600' : 'text-slate-400'}`}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TrackTicketPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-slate-500">Loading tracker...</div>}>
      <TrackTicketContent />
    </Suspense>
  );
}
