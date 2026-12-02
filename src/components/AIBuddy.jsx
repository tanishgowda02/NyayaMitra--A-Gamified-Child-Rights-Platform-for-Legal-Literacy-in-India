// src/components/AIBuddy.jsx
import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bot, Send, Volume2, Pause, Sparkles, ShieldCheck, PhoneCall, BookOpen, Lock } from 'lucide-react';

const QUICK_PROMPTS = [
  { label: "🏫 School asking for donation/fee?", query: "My school is asking for a capitation fee or denying admission without a birth certificate. What are my rights?" },
  { label: "📱 Someone is bullying me online", query: "Someone is sending mean messages and threatening to share my photo online. What should I do?" },
  { label: "🛡️ What is Safe vs Unsafe Touch?", query: "Explain safe touch, unsafe touch, and my personal body boundaries under POCSO." },
  { label: "🔒 App asking for my home address", query: "A game app is asking for my home address, school name, and phone number. Is it safe?" },
];

// Built-in Statutory Knowledge Engine (Works offline / without API key)
const getLocalLegalResponse = (input) => {
  const q = input.toLowerCase();

  if (q.includes('fee') || q.includes('admission') || q.includes('school') || q.includes('birth') || q.includes('rte')) {
    return {
      statute: "Right to Education (RTE) Act, 2009 — Sections 3, 13 & 14",
      answer: "Every child aged 6 to 14 has a fundamental right to free and compulsory education! Under Section 13, schools are strictly forbidden from demanding capitation fees or donations. Under Section 14, a school cannot deny you admission just because you don't have a birth certificate—an alternative age declaration by your parent or guardian is legally valid.",
      actionTip: "Ask your parents to show a written request citing RTE Section 14, or report the violation to the District Education Officer or Childline 1098."
    };
  }

  if (q.includes('bully') || q.includes('photo') || q.includes('online') || q.includes('cyber') || q.includes('scam') || q.includes('link')) {
    return {
      statute: "IT Act, 2000 (Sec 66D / 66E) & POCSO Cyber Protections",
      answer: "Cyberbullying, morphing photos, and online threats are serious crimes. You never have to handle this alone, and it is never your fault if someone threatens you online.",
      actionTip: "1. Do NOT reply or delete the messages—take screenshots as evidence.\n2. Block the account immediately.\n3. Tell a trusted parent or teacher, and report it on cybercrime.gov.in or call 1930."
    };
  }

  if (q.includes('touch') || q.includes('pocso') || q.includes('body') || q.includes('boundary') || q.includes('unsafe')) {
    return {
      statute: "POCSO Act, 2012 (Protection of Children from Sexual Offences)",
      answer: "Your body belongs to you! A 'Safe Touch' makes you feel cared for and comfortable (like a high-five or a doctor checkup with a parent present). An 'Unsafe Touch' makes you feel scared, confused, uncomfortable, or is kept a secret.",
      actionTip: "Follow the NO – GO – TELL rule: Say 'NO' loudly, 'GO' away to a safe place immediately, and 'TELL' a trusted adult (parent, teacher, or call 1098)."
    };
  }

  if (q.includes('address') || q.includes('data') || q.includes('privacy') || q.includes('app') || q.includes('dpdp')) {
    return {
      statute: "Digital Personal Data Protection (DPDP) Act, 2023 — Section 9",
      answer: "Under Indian law, apps and websites cannot collect or track personal data of children under 18 without verifiable parental consent. Never share your home address, school name, passwords, or OTPs with online games or strangers.",
      actionTip: "Close the app, do not enter your details, and ask a parent to review the app's privacy permissions."
    };
  }

  return {
    statute: "UNCRC & Indian Child Protection Framework",
    answer: "As a child in India, you are protected by laws guaranteeing your right to education (RTE Act), safety from abuse (POCSO Act), and online data privacy (DPDP Act). You always have the right to be heard, protected, and respected.",
    actionTip: "If you or a friend ever feel unsafe or need immediate help, you can call Childline 1098 for free 24/7 from any phone."
  };
};

export default function AIBuddy() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      statute: 'NyayaMitra Legal Guide',
      text: "Namaste! I'm NyayaBuddy, your friendly legal safety companion. Ask me anything about your school rights, online safety, or personal protection—or tap a question below!",
      actionTip: "All conversations here are private and designed to help you stay safe."
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [speakingId, setSpeakingId] = useState(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  const toggleSpeak = (msgId, fullText) => {
    if (!('speechSynthesis' in window)) return;

    if (speakingId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
    } else {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(fullText);
      utterance.rate = 0.95;
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      setSpeakingId(msgId);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSend = async (customQuery) => {
    const queryText = (customQuery || input).trim();
    if (!queryText || isTyping) return;

    const userMsg = { id: Date.now(), sender: 'user', text: queryText };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

    try {
      if (apiKey) {
        // Live Gemini API call if VITE_GEMINI_API_KEY is configured in .env
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{
                parts: [{
                  text: `You are NyayaBuddy, a warm, encouraging legal literacy assistant for Indian school children (ages 6-14). Answer this question clearly in 3-4 simple sentences, citing the relevant Indian law (RTE Act 2009, POCSO Act 2012, IT Act 2000, or DPDP Act 2023) and ending with a practical safety tip mentioning Childline 1098 if relevant. Question: "${queryText}"`
                }]
              }]
            })
          }
        );

        const data = await response.json();
        const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

        if (aiText) {
          setMessages((prev) => [
            ...prev,
            {
              id: Date.now() + 1,
              sender: 'bot',
              statute: 'NyayaBuddy AI • Indian Child Law',
              text: aiText,
              actionTip: "Need urgent help? Call Childline 1098 (Toll-Free, 24/7)."
            }
          ]);
          setIsTyping(false);
          return;
        }
      }
    } catch (err) {
      // Fall back smoothly to local statutory knowledge engine
    }

    // Simulated brief thinking delay + local statutory knowledge response
    setTimeout(() => {
      const localReply = getLocalLegalResponse(queryText);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          statute: localReply.statute,
          text: localReply.answer,
          actionTip: localReply.actionTip
        }
      ]);
      setIsTyping(false);
    }, 500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
            <Bot className="w-8 h-8" />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              24/7 Safe Legal Companion
            </span>
            <h1 className="text-2xl md:text-3xl font-black mt-1.5">NyayaBuddy AI Assistant</h1>
            <p className="text-xs text-slate-400 mt-0.5">Ask questions about school rules, cyber safety, and your constitutional rights in simple language.</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-950 px-4 py-2.5 rounded-2xl border border-emerald-500/30 text-xs font-bold text-emerald-400">
          <Lock className="w-4 h-4" /> Child-Safe & Private
        </div>
      </div>

      {/* Main Chat Container */}
      <div className="bg-slate-900 border-2 border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[560px]">
        
        {/* Messages Feed */}
        <div className="flex-1 overflow-y-auto p-5 md:p-6 space-y-4 bg-slate-950/70">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'user' ? (
                <div className="max-w-md bg-amber-500 text-slate-950 font-bold text-sm px-5 py-3.5 rounded-2xl rounded-tr-sm shadow-md">
                  {msg.text}
                </div>
              ) : (
                <div className="max-w-2xl bg-slate-900 border border-slate-800 text-slate-100 p-5 rounded-2xl rounded-tl-sm shadow-lg space-y-3">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <span className="text-[11px] font-black uppercase text-amber-400 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" /> {msg.statute}
                    </span>
                    <button
                      onClick={() => toggleSpeak(msg.id, `${msg.text}. ${msg.actionTip || ''}`)}
                      className={`px-2.5 py-1 rounded-xl text-[11px] font-bold flex items-center gap-1.5 border transition ${
                        speakingId === msg.id
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                          : 'bg-slate-800 hover:bg-slate-700 text-amber-300 border-slate-700'
                      }`}
                    >
                      {speakingId === msg.id ? <><Pause className="w-3 h-3" /> Pause</> : <><Volume2 className="w-3 h-3" /> Listen</>}
                    </button>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-200 whitespace-pre-line">{msg.text}</p>

                  {msg.actionTip && (
                    <div className="bg-emerald-950/60 border border-emerald-500/30 p-3 rounded-xl text-xs text-emerald-200 flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="whitespace-pre-line font-medium">{msg.actionTip}</span>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-slate-900 border border-slate-800 text-amber-400 text-xs font-bold px-4 py-3 rounded-2xl flex items-center gap-2">
                <Sparkles className="w-4 h-4 animate-spin" /> Checking Indian Child Rights Statutes...
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Quick Prompt Suggestions */}
        <div className="px-4 py-2.5 bg-slate-900 border-t border-slate-800 flex gap-2 overflow-x-auto">
          {QUICK_PROMPTS.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(item.query)}
              className="shrink-0 px-3.5 py-1.5 bg-slate-800 hover:bg-amber-500/20 text-slate-200 hover:text-amber-300 border border-slate-700 hover:border-amber-500/40 rounded-xl text-xs font-bold transition"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-4 bg-slate-900 border-t border-slate-800 flex items-center gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question here (e.g., Can a teacher hit a student?)"
            className="flex-1 bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-2xl px-4 py-3.5 text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="px-6 py-3.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-black rounded-2xl text-sm flex items-center gap-2 transition active:scale-95"
          >
            Ask <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

    </div>
  );
}