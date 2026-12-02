// src/components/StoryQuestModal.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, CheckCircle2, XCircle, Volume2, VolumeX, Pause, Play, ArrowRight, X, Globe } from 'lucide-react';
import { STORY_QUESTS } from '../data/storyQuests';

export default function StoryQuestModal({ quest, stageId, onClose, onAddXP, onComplete }) {
  const activeStageId = quest?.id || stageId || 1;
  const questData = STORY_QUESTS[activeStageId] || STORY_QUESTS[1];
  
  const [narrationLang, setNarrationLang] = useState('en-US');
  const [isMuted, setIsMuted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  
  // Get localized content based on selected language (fallback to English if missing)
  const lang = questData.title[narrationLang] ? narrationLang : 'en-US';
  const title = questData.title[lang];
  const act = questData.act[lang];
  const scenario = questData.scenario[lang];
  const choices = questData.choices[lang] || questData.choices['en-US'];

  const [selectedChoice, setSelectedChoice] = useState(null);
  const [safetyHP, setSafetyHP] = useState(100);
  const [isAnswered, setIsAnswered] = useState(false);

  // Speech narration handler
  const speakText = (text) => {
    if (!('speechSynthesis' in window) || isMuted) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
    setIsPaused(false);
  };

  // Speak scenario automatically on open or language change
  useEffect(() => {
    if (!isMuted) {
      speakText(scenario);
    }
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, [scenario, narrationLang, isMuted]);

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      speakText(scenario);
    } else {
      setIsMuted(true);
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    }
  };

  const togglePause = () => {
    if (!('speechSynthesis' in window)) return;
    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  };

  const handleChoiceSelect = (choice) => {
    setSelectedChoice(choice);
    setIsAnswered(true);
    const newHP = Math.max(0, safetyHP + choice.hpChange);
    setSafetyHP(newHP);
    speakText(choice.feedback);
  };

  const handleClose = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    onClose();
  };

  const handleClaimAndReturn = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    const earnedXP = selectedChoice?.isCorrect ? 200 : 50;
    if (onAddXP) onAddXP(earnedXP);
    else if (onComplete) onComplete(earnedXP);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 md:p-6">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white border-2 border-slate-200 rounded-3xl max-w-4xl w-full max-h-[92vh] shadow-2xl flex flex-col relative overflow-hidden text-slate-900"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4 shrink-0 pr-16 bg-white">
          <div>
            <span className="text-xs font-black uppercase bg-amber-100 text-amber-800 px-3 py-1 rounded-full border border-amber-200">
              {act}
            </span>
            <h2 className="text-2xl font-black text-slate-900 mt-1">{title}</h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Language Selector */}
            <div className="flex items-center gap-1.5 bg-slate-100 px-3.5 py-2 rounded-2xl border border-slate-200">
              <Globe className="w-4 h-4 text-slate-500" />
              <select
                value={narrationLang}
                onChange={(e) => setNarrationLang(e.target.value)}
                className="bg-transparent text-xs font-black text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="en-US">English (US)</option>
                <option value="hi-IN">Hindi (हिन्दी)</option>
              </select>
            </div>

            {/* Audio Controls */}
            <button
              onClick={toggleMute}
              className={`p-2.5 rounded-2xl transition-colors border ${
                isMuted ? 'bg-rose-100 text-rose-700 border-rose-200' : 'bg-slate-100 text-slate-700 hover:bg-amber-100 border-slate-200'
              }`}
              title={isMuted ? "Unmute Audio" : "Mute Audio"}
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>

            {!isMuted && (
              <button
                onClick={togglePause}
                className="p-2.5 bg-slate-100 hover:bg-amber-100 text-slate-700 rounded-2xl transition-colors border border-slate-200"
                title={isPaused ? "Resume Audio" : "Pause Audio"}
              >
                {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
              </button>
            )}

            {/* Safety Shield HP */}
            <div className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-2xl">
              <Shield className="w-5 h-5 text-emerald-400 fill-emerald-400" />
              <div className="text-right">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Safety HP</div>
                <div className="text-sm font-black text-emerald-400">{safetyHP}%</div>
              </div>
            </div>
          </div>

          {/* Close X Button */}
          <button
            onClick={handleClose}
            className="absolute top-6 right-6 p-2 bg-slate-100 hover:bg-rose-100 text-slate-500 hover:text-rose-600 rounded-2xl transition-colors"
            title="Close Quest"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Main Content Body */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50/50">
          
          {/* Scenario Card */}
          <div className="bg-white border-2 border-slate-200/80 rounded-2xl p-6 space-y-3 shadow-sm">
            <div className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center justify-between">
              <span>Interactive Scenario:</span>
              <span className="text-xs text-emerald-600 font-bold">
                {isMuted ? "🔇 Audio Muted" : isPaused ? "⏸️ Audio Paused" : `🔊 Narration Active (${lang})`}
              </span>
            </div>
            <p className="text-base font-medium text-slate-800 leading-relaxed">
              "{scenario}"
            </p>
          </div>

          {/* Choices Section */}
          {!isAnswered ? (
            <div className="space-y-3">
              <div className="text-xs font-black uppercase text-amber-800 tracking-wider">What is your legal action?</div>
              {choices.map((choice, idx) => (
                <button
                  key={idx}
                  onClick={() => handleChoiceSelect(choice)}
                  className="w-full text-left p-4 md:p-5 rounded-2xl bg-white hover:bg-amber-50/80 border-2 border-slate-200 hover:border-amber-400 font-bold text-sm md:text-base text-slate-800 transition-all flex items-center justify-between shadow-sm group"
                >
                  <span className="leading-relaxed">{choice.text}</span>
                  <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-amber-600 shrink-0 ml-3" />
                </button>
              ))}
            </div>
          ) : (
            /* Feedback & Completion */
            <div className="space-y-6">
              <div className={`p-6 rounded-2xl border-2 ${
                selectedChoice.isCorrect 
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950' 
                  : 'bg-rose-50 border-rose-300 text-rose-950'
              } flex items-start gap-4 shadow-sm`}>
                {selectedChoice.isCorrect ? (
                  <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-7 h-7 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div className="space-y-2">
                  <div className="font-black text-base">
                    {selectedChoice.isCorrect ? "Law & Safety Rule Mastered!" : "Safety Warning!"}
                  </div>
                  <p className="text-sm font-medium leading-relaxed">{selectedChoice.feedback}</p>
                  {selectedChoice.evidence && (
                    <div className="pt-2">
                      <span className="text-xs font-black uppercase bg-purple-100 text-purple-800 px-3 py-1.5 rounded-xl border border-purple-200 inline-block">
                        📁 Dossier Unlocked: {selectedChoice.evidence}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={handleClaimAndReturn}
                className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-2xl text-base shadow-xl flex items-center justify-center gap-2 transition-transform active:scale-95"
              >
                <Award className="w-5 h-5" /> Claim XP & Return to Overworld Map
              </button>
            </div>
          )}

        </div>
      </motion.div>
    </div>
  );
}