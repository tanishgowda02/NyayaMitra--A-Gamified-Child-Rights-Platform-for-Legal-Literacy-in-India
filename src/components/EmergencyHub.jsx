// src/components/EmergencyHub.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  PhoneCall,
  ShieldAlert,
  Globe,
  Copy,
  Check,
  HeartHandshake,
  Lock,
  EyeOff,
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';

const HELPLINES = [
  {
    id: '1098',
    number: '1098',
    title: 'CHILDLINE India (24/7)',
    badge: 'Primary Child SOS',
    description: 'Free, confidential 24-hour emergency phone service for any child in distress, facing abuse, or denied basic rights.',
    accent: 'border-rose-500/60 bg-slate-900',
    btnColor: 'bg-rose-600 hover:bg-rose-500 text-white',
    badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40'
  },
  {
    id: '1930',
    number: '1930',
    title: 'National Cyber Crime Helpline',
    badge: 'Online Safety & Fraud',
    description: 'Immediate assistance for online bullying, photo morphing, blackmail, OTP scams, or suspicious links.',
    accent: 'border-amber-500/60 bg-slate-900',
    btnColor: 'bg-amber-500 hover:bg-amber-400 text-slate-950',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40'
  },
  {
    id: '112',
    number: '112',
    title: 'National Emergency Response',
    badge: 'Police & Immediate Rescue',
    description: 'Pan-India emergency response number connecting directly to local police, ambulance, and rescue teams.',
    accent: 'border-blue-500/60 bg-slate-900',
    btnColor: 'bg-blue-600 hover:bg-blue-500 text-white',
    badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/40'
  }
];

const ACTION_GUIDES = {
  touch: {
    title: 'Unsafe Touch or Personal Boundary Violation',
    statute: 'Protected under POCSO Act, 2012',
    steps: [
      { title: '1. Say "NO" Loudly', detail: 'You have full control over your body. Shout "NO!" or "STOP!" firmly—even if the person is an adult or someone you know.' },
      { title: '2. GO to a Safe Place', detail: 'Run immediately to a crowded area, a neighbor’s house, your school office, or back to your parents.' },
      { title: '3. TELL a Trusted Adult', detail: 'Never keep an unsafe touch a secret. Tell your mother, father, a favorite teacher, or dial 1098 right away.' }
    ]
  },
  cyber: {
    title: 'Cyberbullying, Threats, or Photo Misuse',
    statute: 'Protected under IT Act Sec 66D/66E & POCSO',
    steps: [
      { title: '1. Do NOT Delete or Reply', detail: 'Take clear screenshots of messages, usernames, and links. Do not argue with the bully.' },
      { title: '2. Block & Lock Privacy', detail: 'Use the Block and Report buttons on the app and switch your account to Private.' },
      { title: '3. Report to Parents & 1930', detail: 'Show the screenshots to a parent or teacher and file a report at cybercrime.gov.in or call 1930.' }
    ]
  },
  school: {
    title: 'School Denial, Capitation Fee, or Child Labour',
    statute: 'Protected under RTE Act 2009 & Child Labour Act',
    steps: [
      { title: '1. Know Your Free Education Right', detail: 'No child aged 6–14 can be forced to work instead of attending school, or denied entry for lacking a birth certificate.' },
      { title: '2. Document the Demand', detail: 'Ask the school to put any fee demand or admission refusal in writing.' },
      { title: '3. Escalate to 1098 or NCPCR', detail: 'Call Childline 1098 or submit a complaint on the NCPCR e-Baal Nidan portal for swift district intervention.' }
    ]
  }
};

export default function EmergencyHub() {
  const [copiedNum, setCopiedNum] = useState(null);
  const [activeGuide, setActiveGuide] = useState('touch');
  const [safeMode, setSafeMode] = useState(false);

  const handleCopy = (num) => {
    navigator.clipboard?.writeText(num);
    setCopiedNum(num);
    setTimeout(() => setCopiedNum(null), 2000);
  };

  // Discreet Safe Screen if a child needs immediate privacy while browsing
  if (safeMode) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 shadow-xl text-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <h2 className="text-xl font-black text-slate-900">Grade 6–8 General Science & Civics Notes</h2>
            <button
              onClick={() => setSafeMode(false)}
              className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" /> Return to NyayaMitra
            </button>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600">
            <p><strong>Chapter 4: Fundamental Rights & Duties in the Indian Constitution</strong></p>
            <p>1. Right to Equality (Articles 14–18): Guarantees equal treatment before the law for every citizen.</p>
            <p>2. Right to Freedom (Articles 19–22): Includes freedom of speech, expression, and protection of life and personal liberty.</p>
            <p>3. Right to Education (Article 21A): Free and compulsory education for all children between the ages of 6 and 14 years.</p>
          </div>
        </div>
      </div>
    );
  }

  const currentGuide = ACTION_GUIDES[activeGuide];

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-8">
      
      {/* Top SOS Header */}
      <div className="bg-slate-900 border-2 border-rose-500/30 rounded-3xl p-6 md:p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 shrink-0">
            <ShieldAlert className="w-9 h-9 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-rose-400 bg-rose-500/10 px-3 py-1 rounded-full border border-rose-500/20">
              24/7 Rapid Child Protection
            </span>
            <h1 className="text-2xl md:text-3xl font-black mt-1.5">Emergency SOS & Helpline Hub</h1>
            <p className="text-xs text-slate-400 mt-1 max-w-xl">
              If you or a friend are in danger, being bullied, or denied your rights, help is free, confidential, and one tap away.
            </p>
          </div>
        </div>

        <button
          onClick={() => setSafeMode(true)}
          className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-2xl text-xs font-bold flex items-center gap-2 transition shrink-0"
          title="Quickly hide this screen behind study notes"
        >
          <EyeOff className="w-4 h-4 text-amber-400" /> Quick Privacy Hide
        </button>
      </div>

      {/* 3 Primary SOS Helpline Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {HELPLINES.map((line) => (
          <motion.div
            key={line.id}
            whileHover={{ y: -4 }}
            className={`rounded-3xl border-2 p-6 text-white flex flex-col justify-between shadow-xl ${line.accent}`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full border ${line.badgeColor}`}>
                  {line.badge}
                </span>
                <button
                  onClick={() => handleCopy(line.number)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                  title="Copy Number"
                >
                  {copiedNum === line.number ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="text-4xl font-black tracking-tight text-white pt-1">{line.number}</div>
              <h2 className="text-lg font-black text-slate-100">{line.title}</h2>
              <p className="text-xs text-slate-300 leading-relaxed">{line.description}</p>
            </div>

            <a
              href={`tel:${line.number}`}
              className={`mt-6 w-full py-3.5 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-lg transition active:scale-95 ${line.btnColor}`}
            >
              <PhoneCall className="w-4 h-4" /> Call {line.number} Now
            </a>
          </motion.div>
        ))}
      </div>

      {/* Step-by-Step Emergency Action Protocols */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 text-white space-y-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <h3 className="text-xl font-black flex items-center gap-2">
              <HeartHandshake className="w-6 h-6 text-amber-400" /> Step-by-Step Safety Action Plan
            </h3>
            <p className="text-xs text-slate-400 mt-1">Select a situation below to see what you should do immediately.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveGuide('touch')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition ${
                activeGuide === 'touch' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              🛡️ Unsafe Touch
            </button>
            <button
              onClick={() => setActiveGuide('cyber')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition ${
                activeGuide === 'cyber' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              📱 Cyberbullying
            </button>
            <button
              onClick={() => setActiveGuide('school')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition ${
                activeGuide === 'school' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              🏫 School Rights
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-lg font-black text-amber-400">{currentGuide.title}</h4>
            <span className="text-xs font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full">
              {currentGuide.statute}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {currentGuide.steps.map((step, i) => (
              <div key={i} className="bg-slate-950 border border-slate-800 p-5 rounded-2xl space-y-2">
                <div className="text-sm font-black text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> {step.title}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Official Online Reporting Portals */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-amber-400 shrink-0" />
            <div className="text-xs">
              <span className="font-black text-white">Official Government Portals:</span>{' '}
              <span className="text-slate-400">Report online crimes at </span>
              <a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer" className="text-amber-400 underline font-bold">
                cybercrime.gov.in
              </a>
              <span className="text-slate-400"> or child rights complaints at </span>
              <a href="https://ncpcr.gov.in" target="_blank" rel="noreferrer" className="text-amber-400 underline font-bold">
                ncpcr.gov.in
              </a>
            </div>
          </div>
          <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1 shrink-0">
            <Lock className="w-3.5 h-3.5 text-emerald-400" /> 100% Confidential
          </span>
        </div>
      </div>

    </div>
  );
}