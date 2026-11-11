'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Wrench, 
  Laptop, 
  Search, 
  RefreshCw, 
  CheckCircle2, 
  Clock, 
  Building2, 
  User, 
  Phone,
  ArrowRight,
  Edit3
} from 'lucide-react';
import { RepairTicket, RepairStatus, AMCInquiry } from '@/lib/types';

export default function AdminPage() {
  const [tickets, setTickets] = useState<RepairTicket[]>([]);
  const [amcList, setAmcList] = useState<AMCInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Editing Ticket
  const [selectedTicket, setSelectedTicket] = useState<RepairTicket | null>(null);
  const [newStatus, setNewStatus] = useState<RepairStatus>('DIAGNOSIS');
  const [techNotes, setTechNotes] = useState('');
  const [updating, setUpdating] = useState(false);

  async function loadData() {
    setLoading(true);
    try {
      const [tRes, aRes] = await Promise.all([
        fetch('/api/tickets'),
        fetch('/api/amc')
      ]);
      const tData = await tRes.json();
      const aData = await aRes.json();
      setTickets(tData);
      setAmcList(aData);
    } catch (err) {
      console.error('Failed to load admin data', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket) return;

    setUpdating(true);
    try {
      const res = await fetch(`/api/tickets/${selectedTicket.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: newStatus,
          notes: techNotes || undefined
        })
      });

      if (res.ok) {
        const updated = await res.json();
        setTickets(tickets.map(t => t.id === updated.id ? updated : t));
        setSelectedTicket(null);
        setTechNotes('');
      }
    } catch (err) {
      console.error('Failed to update ticket', err);
    } finally {
      setUpdating(false);
    }
  };

  const filteredTickets = tickets.filter(t => {
    const matchesFilter = filterStatus === 'all' || t.currentStatus === filterStatus;
    const matchesSearch = t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.customerPhone.includes(searchQuery) ||
      t.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200 gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                Staff & Engineer Portal
              </span>
              <span className="text-xs text-slate-500">• Workbench Live Management</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              Apar System Service Operations
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadData}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg shadow-xs"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </button>
            <Link
              href="/book-repair"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs"
            >
              + Create New Ticket
            </Link>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Tickets</span>
            <p className="text-3xl font-black text-slate-900 mt-1">{tickets.length}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">In Repair / Lab</span>
            <p className="text-3xl font-black text-amber-600 mt-1">
              {tickets.filter(t => t.currentStatus === 'REPAIRING' || t.currentStatus === 'DIAGNOSIS').length}
            </p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Ready for Handover</span>
            <p className="text-3xl font-black text-emerald-600 mt-1">
              {tickets.filter(t => t.currentStatus === 'READY_FOR_DELIVERY').length}
            </p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Corporate AMC Leads</span>
            <p className="text-3xl font-black text-blue-600 mt-1">{amcList.length}</p>
          </div>
        </div>

        {/* Tickets Management Table */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 mb-10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
            <h2 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
              <Wrench className="w-5 h-5 text-blue-600" />
              Service & Repair Job Sheets
            </h2>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <input
                type="text"
                placeholder="Search ticket, phone, client..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl px-3 py-2"
              />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2"
              >
                <option value="all">Status: All</option>
                <option value="CHECKED_IN">Checked In</option>
                <option value="DIAGNOSIS">Diagnosis</option>
                <option value="WAITING_APPROVAL">Waiting Approval</option>
                <option value="REPAIRING">Repairing</option>
                <option value="QC_TESTING">QC Testing</option>
                <option value="READY_FOR_DELIVERY">Ready for Delivery</option>
                <option value="DELIVERED">Delivered</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider border-y border-slate-200 font-bold">
                <tr>
                  <th className="py-3 px-4">Ticket ID</th>
                  <th className="py-3 px-4">Client</th>
                  <th className="py-3 px-4">Device</th>
                  <th className="py-3 px-4">Fault</th>
                  <th className="py-3 px-4">Current Status</th>
                  <th className="py-3 px-4">Assigned Tech</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTickets.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3.5 px-4 font-mono font-bold text-blue-600">
                      <Link href={`/track-ticket?q=${t.id}`} className="hover:underline">
                        {t.id}
                      </Link>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{t.customerName}</div>
                      <div className="text-slate-500 text-[11px]">{t.customerPhone}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-800">{t.brand} {t.model}</div>
                      <div className="text-slate-400 text-[10px]">{t.deviceType}</div>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-700 max-w-xs truncate">
                      {t.issueCategory}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-800 border border-blue-200">
                        {t.currentStatus}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 font-medium">
                      {t.technicianAssigned}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => {
                          setSelectedTicket(t);
                          setNewStatus(t.currentStatus);
                          setTechNotes(t.technicianNotes || '');
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold text-slate-700 bg-slate-100 hover:bg-blue-600 hover:text-white rounded-md transition"
                      >
                        <Edit3 className="w-3 h-3" /> Update
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal: Update Ticket Status */}
        {selectedTicket && (
          <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 max-w-lg w-full">
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Update Ticket {selectedTicket.id}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {selectedTicket.brand} {selectedTicket.model} • {selectedTicket.customerName}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedTicket(null)}
                  className="text-slate-400 hover:text-slate-600 font-bold text-lg"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleUpdateStatus} className="space-y-4 mt-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Select New Status *
                  </label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as RepairStatus)}
                    className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="CHECKED_IN">CHECKED_IN (Checked In)</option>
                    <option value="DIAGNOSIS">DIAGNOSIS (Hardware Diagnostic)</option>
                    <option value="WAITING_APPROVAL">WAITING_APPROVAL (Quote Approval)</option>
                    <option value="REPAIRING">REPAIRING (Chip-Level Repair)</option>
                    <option value="QC_TESTING">QC_TESTING (Quality Control Testing)</option>
                    <option value="READY_FOR_DELIVERY">READY_FOR_DELIVERY (Ready for Pickup)</option>
                    <option value="DELIVERED">DELIVERED (Completed & Delivered)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Technician Bench Log / Notes
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Enter diagnostic observations, components replaced, voltage measurements, etc..."
                    value={techNotes}
                    onChange={(e) => setTechNotes(e.target.value)}
                    className="w-full text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedTicket(null)}
                    className="px-4 py-2 text-xs font-bold text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={updating}
                    className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm"
                  >
                    {updating ? 'Saving...' : 'Save & Publish to Customer Tracker'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Corporate AMC Inquiries Section */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6">
          <h2 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2 mb-4">
            <Building2 className="w-5 h-5 text-blue-600" />
            Corporate AMC Leads & SLA Inquiries
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider border-y border-slate-200 font-bold">
                <tr>
                  <th className="py-3 px-4">Lead ID</th>
                  <th className="py-3 px-4">Company</th>
                  <th className="py-3 px-4">Contact</th>
                  <th className="py-3 px-4">Systems</th>
                  <th className="py-3 px-4">Plan Selected</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {amcList.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-mono font-bold text-blue-600">{a.id}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{a.companyName}</td>
                    <td className="py-3 px-4 text-slate-700">{a.contactPerson} ({a.phone})</td>
                    <td className="py-3 px-4 font-black text-slate-900">{a.systemCount} Units</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                        {a.plan}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
