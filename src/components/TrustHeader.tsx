import React from 'react';
import { Phone, Clock, MapPin, ShieldCheck, MessageCircle } from 'lucide-react';

export default function TrustHeader() {
  return (
    <div className="bg-[#f5c542] text-stone-950 text-xs py-2 px-4 border-b border-amber-500/70">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-4 flex-wrap justify-center md:justify-start">
          <span className="flex items-center gap-1.5 font-bold text-stone-950">
            <ShieldCheck className="w-4 h-4 text-red-700" />
            ISO 9001:2015 Certified Repair &amp; Sales Center
          </span>
          <span className="hidden lg:inline text-stone-900/30">|</span>
          <span className="flex items-center gap-1 font-medium text-stone-900">
            <Clock className="w-3.5 h-3.5 text-red-700" />
            Mon - Sat: 10:00 AM - 8:30 PM
          </span>
          <span className="hidden lg:inline text-stone-900/30">|</span>
          <span className="flex items-center gap-1 font-medium text-stone-900">
            <MapPin className="w-3.5 h-3.5 text-red-700" />
            #250, Chenoy Trade Center, Parklane, Secunderabad-03
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a 
            href="tel:+918686755610" 
            className="flex items-center gap-1.5 font-bold text-stone-950 hover:text-red-700 transition"
          >
            <Phone className="w-3.5 h-3.5 text-red-700" />
            +91 86867 55610 / 90301 31800
          </a>
          <a
            href="https://wa.me/918686755610?text=Hello%20Apar%20Systems,%20I%20need%20assistance%20with%20a%20laptop/desktop"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 bg-stone-950 text-amber-300 hover:bg-stone-800 px-2.5 py-0.5 rounded-full font-bold transition"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
