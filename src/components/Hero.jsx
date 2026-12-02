import React from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles, ShieldCheck, Lock, BookOpen } from 'lucide-react';

export default function Hero({ onNavigate }) {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 px-6 max-w-7xl mx-auto text-center">
      {/* Background Gradient Blurs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-300/30 rounded-full blur-3xl -z-10" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-yellow-200/40 rounded-full blur-3xl -z-10" />

      {/* Top Pill Badge */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-amber-900 text-xs font-extrabold mb-6 shadow-xs"
      >
        <Sparkles className="w-4 h-4 text-amber-600" />
        <span>Empowering India's Youth with Legal Awareness</span>
      </motion.div>

      {/* Main Headline */}
      <motion.h1 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-4xl sm:text-6xl font-black text-slate-900 leading-tight max-w-4xl mx-auto"
      >
        Know Your Rights.{' '}
        <span className="bg-gradient-to-r from-amber-600 via-orange-500 to-amber-500 bg-clip-text text-transparent">
          Play the Game.
        </span>{' '}
        Change the World.
      </motion.h1>

      {/* Subtitle */}
      <motion.p 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed"
      >
        An interactive, game-powered legal literacy platform designed for children, parents, and teachers. Learn safety, rights, and privacy through bite-sized quests.
      </motion.p>

      {/* Action Buttons */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <button 
          onClick={() => {
            const overworld = document.getElementById('overworld-map');
            if (overworld) {
              overworld.scrollIntoView({ behavior: 'smooth' });
            } else {
              window.scrollTo({ top: 600, behavior: 'smooth' });
            }
          }}
          className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-extrabold text-base shadow-lg shadow-amber-500/25 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Play className="w-5 h-5 fill-current" /> Play Quests Now
        </button>

        <button 
          onClick={() => {
            if (onNavigate) {
              onNavigate('ai-buddy');
            }
          }}
          className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white hover:bg-amber-50/50 border border-amber-200 text-amber-900 font-bold text-base shadow-xs transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-5 h-5 text-amber-600" /> Ask AI Legal Buddy
        </button>
      </motion.div>

      {/* Floating Badges */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <motion.div 
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="p-5 bg-white/80 backdrop-blur-md rounded-2xl border border-amber-100 shadow-xl shadow-amber-500/5 flex items-center gap-4 text-left"
        >
          <div className="p-3 bg-indigo-100 rounded-xl text-indigo-700">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-sm">Right to Education</h3>
            <p className="text-xs text-slate-500 mt-0.5">RTE Act 2009 Awareness</p>
          </div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
          className="p-5 bg-white/80 backdrop-blur-md rounded-2xl border border-amber-100 shadow-xl shadow-amber-500/5 flex items-center gap-4 text-left"
        >
          <div className="p-3 bg-rose-100 rounded-xl text-rose-700">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-sm">POCSO Safety</h3>
            <p className="text-xs text-slate-500 mt-0.5">Safe vs. Unsafe Touch</p>
          </div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut" }}
          className="p-5 bg-white/80 backdrop-blur-md rounded-2xl border border-amber-100 shadow-xl shadow-amber-500/5 flex items-center gap-4 text-left"
        >
          <div className="p-3 bg-emerald-100 rounded-xl text-emerald-700">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-sm">Digital Rights</h3>
            <p className="text-xs text-slate-500 mt-0.5">Online Cyber Security</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}