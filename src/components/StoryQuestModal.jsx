import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Volume2, VolumeX, Shield, Heart, Sparkles, FolderPlus, CheckCircle2, AlertTriangle, ChevronRight } from 'lucide-react';
import { STORY_QUESTS } from '../data/storyQuests';
import { speakText, stopSpeech, playSFX } from '../utils/audio';

export default function StoryQuestModal({ quest, onClose, onAddXP }) {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [shieldHP, setShieldHP] = useState(100);
  const [dossier, setDossier] = useState([]);
  const [isMuted, setIsMuted] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [gameState, setGameState] = useState('dialogue'); // 'dialogue' | 'feedback' | 'ended'

  const questData = STORY_QUESTS[quest?.id] || STORY_QUESTS[1];
  const currentDialogue = questData.dialogues[currentStepIdx];

  // Speak dialogue on step change
  useEffect(() => {
    if (!isMuted && currentDialogue) {
      speakText(`${currentDialogue.speaker} says: ${currentDialogue.text}`, questData.character.voice);
    }
    return () => stopSpeech();
  }, [currentStepIdx, isMuted]);

  const handleCollectClue = (clue) => {
    if (!dossier.find((c) => c.id === clue.id)) {
      playSFX('clue');
      setDossier([...dossier, clue]);
    }
  };

  const handleChoice = (choice) => {
    setSelectedChoice(choice);
    if (choice.isCorrect) {
      playSFX('correct');
    } else {
      playSFX('wrong');
      setShieldHP((prev) => Math.max(0, prev - choice.damage));
    }
    setGameState('feedback');
  };

  const handleNextStep = () => {
    stopSpeech();
    if (currentStepIdx + 1 < questData.dialogues.length && shieldHP > 0) {
      setCurrentStepIdx((prev) => prev + 1);
      setSelectedChoice(null);
      setGameState('dialogue');
    } else {
      setGameState('ended');
    }
  };

  const handleFinish = () => {
    if (shieldHP > 0) onAddXP(quest.points + dossier.length * 20);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md text-slate-900">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setIsMuted(!isMuted)} className="p-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-amber-400">
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5 animate-pulse" />}
            </button>
            <div>
              <span className="text-amber-400 text-xs font-black uppercase tracking-wider">{questData.category}</span>
              <h2 className="text-lg font-black">{questData.title}</h2>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700">
              <Heart className={`w-5 h-5 ${shieldHP > 0 ? 'text-rose-500 fill-rose-500' : 'text-slate-600'}`} />
              <span className="text-sm font-black text-white">{shieldHP} HP</span>
            </div>
            <button onClick={onClose} className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-full text-slate-400"><X className="w-5 h-5" /></button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {gameState !== 'ended' ? (
            <>
              {/* Dialogue Box with Avatars */}
              <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-5 mb-6 relative">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl bg-amber-100 p-2 rounded-2xl border border-amber-300">{currentDialogue.avatar}</span>
                  <div>
                    <h3 className="font-black text-slate-800 text-sm">{currentDialogue.speaker}</h3>
                    <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">Interactive Visual Novel</span>
                  </div>
                </div>
                <p className="text-slate-700 font-medium text-sm leading-relaxed">{currentDialogue.text}</p>

                {/* Evidence Clue Banner */}
                {currentDialogue.clue && (
                  <button
                    onClick={() => handleCollectClue(currentDialogue.clue)}
                    className="mt-4 w-full bg-amber-500/10 hover:bg-amber-500/20 border border-amber-400/40 p-3 rounded-xl flex items-center justify-between text-left transition-all"
                  >
                    <div className="flex items-center gap-2">
                      <FolderPlus className="w-5 h-5 text-amber-600" />
                      <div>
                        <div className="text-xs font-black text-amber-900">Legal Evidence Clue Found!</div>
                        <div className="text-[11px] text-amber-800 font-medium">{currentDialogue.clue.name}: {currentDialogue.clue.desc}</div>
                      </div>
                    </div>
                    <span className="text-[10px] bg-amber-500 text-slate-950 font-black px-2 py-1 rounded-lg">
                      {dossier.some((c) => c.id === currentDialogue.clue.id) ? 'Collected ✓' : '+Tap to Collect'}
                    </span>
                  </button>
                )}
              </div>

              {/* Choices */}
              {gameState === 'dialogue' && (
                <div className="space-y-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">Choose your decision:</h4>
                  {currentDialogue.choices.map((choice, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleChoice(choice)}
                      className="w-full text-left p-4 rounded-xl border-2 border-slate-200 hover:border-amber-400 hover:bg-amber-50 transition-all font-bold text-sm text-slate-800 flex justify-between items-center group"
                    >
                      <span>{choice.text}</span>
                      <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-amber-500 shrink-0" />
                    </button>
                  ))}
                </div>
              )}

              {/* Legal Feedback */}
              {gameState === 'feedback' && selectedChoice && (
                <div className={`p-5 rounded-2xl border-2 ${selectedChoice.isCorrect ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-rose-50 border-rose-300 text-rose-950'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    {selectedChoice.isCorrect ? <CheckCircle2 className="w-6 h-6 text-emerald-600" /> : <AlertTriangle className="w-6 h-6 text-rose-600" />}
                    <h4 className="font-black text-base">{selectedChoice.isCorrect ? "Correct Action!" : "Unsafe Choice"}</h4>
                  </div>
                  <p className="text-xs font-medium leading-relaxed mb-4">{selectedChoice.feedback}</p>
                  <button onClick={handleNextStep} className="w-full bg-slate-900 text-white font-black py-3 rounded-xl text-sm flex items-center justify-center gap-2">
                    Continue Story <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          ) : (
            /* Victory / End Screen */
            <div className="text-center py-6 space-y-4">
              <div className="w-20 h-20 bg-amber-100 text-amber-500 rounded-full flex items-center justify-center mx-auto border-4 border-amber-200">
                <Sparkles className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black">{shieldHP > 0 ? "Scenario Cleared!" : "Shield Depleted"}</h3>
              <p className="text-xs text-slate-500 font-medium">Evidence Clues Collected: {dossier.length}</p>
              <button onClick={handleFinish} className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-3 rounded-xl text-sm">
                Claim {quest.points + dossier.length * 20} XP & Exit
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}