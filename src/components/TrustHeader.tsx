import React from 'react';
import { Phone, Clock, MapPin, ShieldCheck, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function TrustHeader() {
  return (
    <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-4 flex-wrap justify-center md:justify-start">
          <span className="flex items-center gap-1.5 font-medium text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            ISO 9001:2015 Certified Repair & Sales Center
          </span>
          <span className="hidden lg:inline text-slate-600">|</span>
          <span className="flex items-center gap-1 text-slate-300">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            Mon - Sat: 9:30 AM - 8:30 PM (Sun Open for Dropoffs)
          </span>
          <span className="hidden lg:inline text-slate-600">|</span>
          <span className="flex items-center gap-1 text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-blue-400" />
            Central Tech Hub, Main Road
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a 
            href="tel:+919820012345" 
            className="flex items-center gap-1.5 font-semibold text-white hover:text-blue-400 transition"
          >
            <Phone className="w-3.5 h-3.5 text-blue-400" />
            Helpdesk: +91 98200 12345
          </a>
          <a
            href="https://wa.me/919820012345?text=Hello%20Apar%20System,%20I%20need%20assistance%20with%20laptop/desktop"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-medium"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp Support
          </a>
          <Link 
            href="/admin" 
            className="text-slate-400 hover:text-slate-200 transition border-l border-slate-700 pl-3"
          >
            Staff Portal
          </Link>
        </div>
      </div>
    </div>
  );
}
