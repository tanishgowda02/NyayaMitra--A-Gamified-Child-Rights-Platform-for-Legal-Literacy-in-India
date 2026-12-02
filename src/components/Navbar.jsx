// src/components/Navbar.jsx
import React from 'react';
import { Shield, MessageSquare, PhoneCall, GraduationCap, LogIn, LogOut, UserCheck } from 'lucide-react';

export default function Navbar({ activeTab, onSelectTab, authSession, onOpenAuth, onLogout }) {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <div 
          onClick={() => onSelectTab('quests')} 
          className="flex items-center gap-2.5 cursor-pointer shrink-0"
        >
          <div className="p-2 bg-amber-500 rounded-2xl text-slate-950 font-black shadow-md">
            <Shield className="w-6 h-6 fill-slate-950" />
          </div>
          <span className="text-xl font-black tracking-tight text-slate-900">NyayaMitra</span>
        </div>

        <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
          <button
            onClick={() => onSelectTab('quests')}
            className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
              activeTab === 'quests' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Shield className="w-4 h-4 text-amber-500" /> Quests
          </button>
          <button
            onClick={() => onSelectTab('ai-buddy')}
            className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
              activeTab === 'ai-buddy' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <MessageSquare className="w-4 h-4 text-purple-500" /> AI Legal Buddy
          </button>
          <button
            onClick={() => onSelectTab('emergency')}
            className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
              activeTab === 'emergency' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <PhoneCall className="w-4 h-4 text-rose-500" /> Emergency Hub (1098)
          </button>
          <button
            onClick={() => onSelectTab('teacher')}
            className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
              activeTab === 'teacher' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <GraduationCap className="w-4 h-4 text-emerald-500" /> Teacher Portal
          </button>
        </nav>

        {/* Auth Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {authSession ? (
            <div className="flex items-center gap-2">
              <div className="px-3 py-1.5 bg-slate-900 text-white rounded-xl text-xs font-black flex items-center gap-1.5 border border-slate-700">
                <UserCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>{authSession.role === 'student' ? authSession.user.username : authSession.user.name}</span>
                {authSession.user.classCode && (
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded-md ml-1">
                    {authSession.user.classCode}
                  </span>
                )}
              </div>
              <button
                onClick={onLogout}
                className="p-2 bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-600 rounded-xl border border-slate-200 transition"
                title="Log Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-amber-400 font-black rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition"
            >
              <LogIn className="w-4 h-4" /> Login / Join
            </button>
          )}
        </div>
      </div>
    </header>
  );
}