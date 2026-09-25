import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, XCircle, Award, Sparkles, ArrowRight, BookOpen } from 'lucide-react';

const mockScenarios = {
  1: {
    question: "Rohan received a message from an unknown online contact asking for his private photos and home address in exchange for free game credits. What should he do?",
    options: [
      { text: "Share the address since free credits are worth it.", correct: false },
      { text: "Block the contact, tell a trusted adult, and report it.", correct: true },
      { text: "Send a fake photo and ignore the address request.", correct: false }
    ],
    explanation: "Under Section 66E of the IT Act and POCSO guidelines, sharing personal details or images with unknown entities exposes children to cyber threats. Reporting and blocking is the legally safe step."
  }
};

export default function QuestModal({ quest, onClose, onAddXP }) {
  if (!quest) return null;

  const scenario = mockScenarios[quest.id] || mockScenarios[1];
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showReward, setShowReward] = useState(false);

  const handleSelect = (idx) => {
    if (isSubmitted) return;
    setSelectedIdx(idx);
  };

  const handleSubmit = () => {
    if (selectedIdx === null) return;
    setIsSubmitted(true);
  };

  const handleClaim = () => {
    setShowReward(true);
    if (onAddXP) onAddXP(150);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
        {/* Backdrop Animation */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0"
        />

        {/* Modal Window */}
        <motion.div 
          initial={{ scale: 0.85, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="relative z-10 bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-amber-200 overflow-hidden"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {!showReward ? (
            <div>
              {/* Header Badge */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-black uppercase tracking-wider bg-amber-100 text-amber-900 px-3 py-1 rounded-full border border-amber-300/60">
                  {quest.category}
                </span>
                <span className="text-xs font-bold text-amber-600 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> {quest.points}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-2">
                {quest.title}
              </h2>

              {/* Scenario Question */}
              <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200/60 text-slate-800 text-sm font-medium mb-6 leading-relaxed">
                {scenario.question}
              </div>

              {/* Multiple Choice Options */}
              <div className="space-y-3 mb-6">
                {scenario.options.map((opt, idx) => {
                  const isSelected = selectedIdx === idx;
                  let btnStyle = "border-slate-200 hover:border-amber-400 bg-white text-slate-800";

                  if (isSubmitted) {
                    if (opt.correct) {
                      btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-950 font-bold shadow-sm";
                    } else if (isSelected && !opt.correct) {
                      btnStyle = "border-rose-500 bg-rose-50 text-rose-950 font-semibold";
                    }
                  } else if (isSelected) {
                    btnStyle = "border-amber-500 bg-amber-50/80 text-amber-950 font-bold shadow-xs";
                  }

                  return (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: isSubmitted ? 1 : 1.01 }}
                      whileTap={{ scale: isSubmitted ? 1 : 0.98 }}
                      onClick={() => handleSelect(idx)}
                      className={`w-full p-4 rounded-2xl border text-left text-sm transition-all flex items-center justify-between gap-3 ${btnStyle}`}
                    >
                      <span>{opt.text}</span>
                      {isSubmitted && opt.correct && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                      {isSubmitted && isSelected && !opt.correct && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                    </motion.button>
                  );
                })}
              </div>

              {/* Legal Explanation Card */}
              {isSubmitted && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-slate-900 text-white rounded-2xl mb-6 text-xs leading-relaxed border border-slate-800"
                >
                  <div className="flex items-center gap-1.5 text-amber-400 font-extrabold mb-1">
                    <BookOpen className="w-4 h-4" /> Legal Rule Breakdown
                  </div>
                  <p className="text-slate-300 font-medium">{scenario.explanation}</p>
                </motion.div>
              )}

              {/* Action Buttons */}
              {!isSubmitted ? (
                <button
                  onClick={handleSubmit}
                  disabled={selectedIdx === null}
                  className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-black rounded-2xl text-sm transition-all shadow-md shadow-amber-500/20"
                >
                  Submit Answer
                </button>
              ) : (
                <button
                  onClick={handleClaim}
                  className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-2xl text-sm transition-all shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2"
                >
                  <span>Claim Reward & XP</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          ) : (
            /* Celebration Reward Screen */
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-6"
            >
              <motion.div 
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-20 h-20 bg-amber-400 rounded-full mx-auto flex items-center justify-center text-slate-950 shadow-xl shadow-amber-500/30 mb-4"
              >
                <Award className="w-10 h-10" />
              </motion.div>

              <h3 className="text-2xl font-black text-slate-900">Quest Completed!</h3>
              <p className="text-sm font-semibold text-amber-600 mt-1">+150 XP Added to Profile</p>

              <div className="mt-6 p-4 bg-amber-50 rounded-2xl border border-amber-200/80 inline-block">
                <span className="text-xs font-bold text-amber-900 uppercase tracking-widest block">Badge Unlocked</span>
                <span className="text-base font-black text-slate-900">🛡️ Cyber Safety Scout</span>
              </div>

              <button
                onClick={onClose}
                className="mt-8 w-full py-3.5 bg-slate-950 hover:bg-slate-900 text-amber-400 font-bold rounded-2xl text-sm transition-all shadow-md"
              >
                Continue Learning
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}