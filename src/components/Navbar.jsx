import React from 'react';
import { Shield, Compass, Bot, PhoneCall, GraduationCap } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-4 z-50 px-6 max-w-7xl mx-auto">
      <nav className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-full px-6 py-3 shadow-sm flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-amber-500 rounded-xl text-slate-950 shadow-sm">
            <Shield className="w-5 h-5 fill-current" />
          </div>
          <span className="text-xl font-black text-slate-900 tracking-tight">
            Nyaya<span className="text-amber-600">Mitra</span>
          </span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
          <a href="#quests" className="flex items-center gap-1.5 hover:text-amber-600 transition-colors">
            <Compass className="w-4 h-4 text-amber-500" /> Quests
          </a>
          <a href="#ai-buddy" className="flex items-center gap-1.5 hover:text-amber-600 transition-colors">
            <Bot className="w-4 h-4 text-amber-500" /> AI Legal Buddy
          </a>
          <a href="#emergency" className="flex items-center gap-1.5 hover:text-rose-600 transition-colors">
            <PhoneCall className="w-4 h-4 text-rose-500" /> Emergency Hub (1098)
          </a>
          <a href="#teacher" className="flex items-center gap-1.5 hover:text-amber-600 transition-colors">
            <GraduationCap className="w-4 h-4 text-emerald-600" /> Teacher Portal
          </a>
        </div>

        {/* Action Button */}
        <button className="px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-extrabold text-sm shadow-md shadow-amber-500/20 transition-all hover:scale-105 active:scale-95">
          Start Adventure
        </button>
      </nav>
    </header>
  );
}