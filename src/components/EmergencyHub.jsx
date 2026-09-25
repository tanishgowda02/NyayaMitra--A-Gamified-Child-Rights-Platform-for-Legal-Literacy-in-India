import React from 'react';
import { PhoneCall, ShieldAlert, Heart, ExternalLink } from 'lucide-react';

export default function EmergencyHub() {
  return (
    <section id="emergency" className="py-16 px-6 max-w-5xl mx-auto">
      <div className="bg-gradient-to-r from-rose-600 via-rose-500 to-orange-500 rounded-3xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-white/10 rounded-full blur-2xl" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-black/30 backdrop-blur-md text-amber-300 text-xs font-extrabold uppercase tracking-wider border border-white/20">
              <ShieldAlert className="w-4 h-4 text-amber-400" /> 24/7 Emergency Helpline
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
              Need Immediate Help?
            </h2>
            <p className="text-rose-100 font-medium text-sm sm:text-base max-w-md">
              Childline 1098 is a free, toll-free, 24-hour emergency phone service for children in distress across India.
            </p>
          </div>

          <a 
            href="tel:1098"
            className="px-8 py-4 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-2xl font-black text-xl shadow-lg flex items-center justify-center gap-3 transition-transform hover:scale-105 active:scale-95 border border-amber-300/40 w-full sm:w-auto"
          >
            <PhoneCall className="w-6 h-6 animate-bounce text-slate-950" />
            <span>Call 1098 Now</span>
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-bold text-white">
          <div className="flex items-center gap-2 bg-black/20 backdrop-blur-md p-3 rounded-xl border border-white/15">
            <Heart className="w-4 h-4 text-amber-300" />
            <span>Free & Confidential Support</span>
          </div>
          <div className="flex items-center gap-2 bg-black/20 backdrop-blur-md p-3 rounded-xl border border-white/15">
            <ShieldAlert className="w-4 h-4 text-amber-300" />
            <span>Protection from Harm & Abuse</span>
          </div>
          <div className="flex items-center gap-2 bg-black/20 backdrop-blur-md p-3 rounded-xl border border-white/15">
            <ExternalLink className="w-4 h-4 text-amber-300" />
            <span>Direct Police & Medical Linkage</span>
          </div>
        </div>
      </div>
    </section>
  );
}