// src/components/TopDownRPGModal.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, Volume2, Pause, Sparkles, CheckCircle2, AlertTriangle } from 'lucide-react';

const DEFAULT_SCENARIO = {
  title: "The School Admission Quest",
  statute: "RTE Act 2009 (Section 14)",
  points: 200,
  scenario: "Rahul (9 yrs old) approaches Sunshine Public School's admission desk. The clerk says: 'Without an official birth certificate, admission is impossible!'",
  choices: [
    {
      id: "c1",
      text: "Cite Section 14 of the RTE Act and request an alternative age declaration.",
      isCorrect: true,
      hpDelta: 10,
      feedback: "Correct! Section 14 strictly mandates that no child shall be denied admission due to lack of proof of age.",
      evidence: "RTE Age Protection Dossier"
    },
    {
      id: "c2",
      text: "Accept the clerk's decision and walk away without joining school.",
      isCorrect: false,
      hpDelta: -20,
      feedback: "Incorrect! Primary education is a fundamental legal right under the Constitution and RTE Act 2009."
    }
  ]
};

const playChime = (type) => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (type === 'talk') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
    } else if (type === 'correct') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(783.99, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
    }

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch (e) {
    // Audio context fallback
  }
};

export default function TopDownRPGModal({ quest, onClose, onAddXP }) {
  const canvasRef = useRef(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const scenarioText = quest?.scenario || DEFAULT_SCENARIO.scenario;
  const choicesList = Array.isArray(quest?.choices) && quest.choices.length > 0 
    ? quest.choices 
    : DEFAULT_SCENARIO.choices;
  const statuteText = quest?.statute || quest?.category || DEFAULT_SCENARIO.statute;
  const questTitle = quest?.title || DEFAULT_SCENARIO.title;

  const [playerPos, setPlayerPos] = useState({ x: 550, y: 260 });
  const [isNearNPC, setIsNearNPC] = useState(true);
  const [dialogueState, setDialogueState] = useState('explore');
  const [selectedChoice, setSelectedChoice] = useState(null);

  const npcPos = { x: 580, y: 160 };

  const movePlayer = useCallback((dx, dy) => {
    if (dialogueState === 'talking' || dialogueState === 'submitted') return;

    setPlayerPos((prev) => {
      const newX = Math.max(40, Math.min(680, prev.x + dx));
      const newY = Math.max(110, Math.min(340, prev.y + dy));

      const dist = Math.hypot(newX - npcPos.x, newY - npcPos.y);
      setIsNearNPC(dist < 110);

      return { x: newX, y: newY };
    });
  }, [dialogueState, npcPos.x, npcPos.y]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') movePlayer(0, -22);
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') movePlayer(0, 22);
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') movePlayer(-22, 0);
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') movePlayer(22, 0);

      if ((e.key === 'e' || e.key === 'E' || e.key === 'Enter') && isNearNPC && dialogueState === 'explore') {
        playChime('talk');
        setDialogueState('talking');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [movePlayer, isNearNPC, dialogueState]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#064e3b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(60, 210, 600, 80);
    ctx.fillRect(520, 90, 120, 130);

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, 85);
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'black 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🏫 SUNSHINE PUBLIC SCHOOL - ADMISSION DESK', canvas.width / 2, 45);

    ctx.fillStyle = '#78350f';
    ctx.fillRect(npcPos.x - 45, npcPos.y - 20, 90, 40);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3;
    ctx.strokeRect(npcPos.x - 45, npcPos.y - 20, 90, 40);

    ctx.fillStyle = '#3b82f6';
    ctx.beginPath();
    ctx.arc(npcPos.x, npcPos.y - 32, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '18px sans-serif';
    ctx.fillText('👨‍💼', npcPos.x, npcPos.y - 25);

    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(playerPos.x, playerPos.y, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.font = '20px sans-serif';
    ctx.fillText('🎒', playerPos.x, playerPos.y + 6);

    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(playerPos.x, playerPos.y + 24, 18, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    if (isNearNPC && dialogueState === 'explore') {
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.roundRect(npcPos.x - 70, npcPos.y - 80, 140, 28, 10);
      ctx.fill();

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText('Press [E] or Tap Talk', npcPos.x, npcPos.y - 62);
    }
  }, [playerPos, isNearNPC, dialogueState, npcPos.x, npcPos.y]);

  const toggleAudioNarration = (text) => {
    if (!('speechSynthesis' in window)) return;

    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
    } else {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;

      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);

      setIsPlayingAudio(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSubmitChoice = () => {
    if (!selectedChoice) return;

    if (selectedChoice.isCorrect) {
      playChime('correct');
    }
    setDialogueState('submitted');
  };

  const handleFinishQuest = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (selectedChoice?.isCorrect) {
      onAddXP(quest?.points || 200);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-slate-950/85 backdrop-blur-md">
      <div className="bg-slate-900 border-2 border-emerald-500/40 w-full max-w-4xl max-h-[92vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col text-white">
        
        {/* Top Header */}
        <div className="bg-slate-800/90 px-6 py-4 flex items-center justify-between border-b border-slate-700 shrink-0">
          <div>
            <span className="text-xs font-black uppercase text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              {statuteText}
            </span>
            <h2 className="text-xl font-black text-white mt-1">{questTitle}</h2>
          </div>
          <button 
            onClick={() => {
              if ('speechSynthesis' in window) window.speechSynthesis.cancel();
              onClose();
            }} 
            className="p-2 rounded-full bg-slate-700 hover:bg-slate-600 transition"
          >
            <X className="w-5 h-5 text-slate-300" />
          </button>
        </div>

        {/* Scrollable Main Body */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-slate-950">
          
          <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-500/30 shadow-2xl flex justify-center bg-slate-950">
            <canvas ref={canvasRef} width={720} height={380} className="w-full max-w-[720px] h-[320px] md:h-[380px] block bg-slate-950" />
          </div>

          {dialogueState === 'explore' && (
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 p-3.5 rounded-2xl border border-slate-800">
              <span className="text-xs text-slate-400 font-bold">Controls: Use WASD / Arrow Keys or Tap Buttons:</span>
              <div className="flex items-center gap-2">
                <button onClick={() => movePlayer(-22, 0)} className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold text-xs text-amber-400">◄ Left</button>
                <button onClick={() => movePlayer(0, -22)} className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold text-xs text-amber-400">▲ Up</button>
                <button onClick={() => movePlayer(0, 22)} className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold text-xs text-amber-400">▼ Down</button>
                <button onClick={() => movePlayer(22, 0)} className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold text-xs text-amber-400">Right ►</button>

                {isNearNPC && (
                  <button
                    onClick={() => {
                      playChime('talk');
                      setDialogueState('talking');
                    }}
                    className="ml-2 px-5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl font-black text-xs animate-bounce shadow-lg"
                  >
                    💬 Talk to Clerk
                  </button>
                )}
              </div>
            </div>
          )}

          {(dialogueState === 'talking' || dialogueState === 'submitted') && (
            <div className="bg-slate-900 border-2 border-amber-500/80 rounded-2xl p-5 shadow-2xl space-y-4">
              
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">👨‍💼</span>
                  <div>
                    <h4 className="text-sm font-black text-amber-400">School Admission Clerk</h4>
                    <p className="text-xs text-slate-400">Sunshine Public School</p>
                  </div>
                </div>

                {/* PAUSE AUDIO BUTTON FIX */}
                <button
                  onClick={() => toggleAudioNarration(scenarioText)}
                  className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all ${
                    isPlayingAudio
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 shadow-md shadow-rose-500/10'
                      : 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border-amber-500/40'
                  }`}
                >
                  {isPlayingAudio ? (
                    <>
                      <Pause className="w-4 h-4 text-rose-400 fill-rose-400 animate-pulse" /> Pause Audio
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-amber-400" /> Listen Audio
                    </>
                  )}
                </button>
              </div>

              <p className="text-sm text-slate-100 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800 font-medium">
                "{scenarioText}"
              </p>

              <div className="space-y-2.5">
                <div className="text-xs font-black uppercase text-amber-400">Select Your Legal Response:</div>
                {choicesList.map((choice) => {
                  const isSelected = selectedChoice?.id === choice.id;
                  let btnStyle = "bg-slate-800/90 border-slate-700 text-slate-200 hover:border-amber-400";

                  if (isSelected) btnStyle = "bg-amber-500/20 border-amber-400 text-amber-300 font-bold";
                  if (dialogueState === 'submitted') {
                    if (choice.isCorrect) btnStyle = "bg-emerald-950 border-emerald-500 text-emerald-300 font-bold";
                    else if (isSelected && !choice.isCorrect) btnStyle = "bg-rose-950 border-rose-500 text-rose-300 font-bold";
                  }

                  return (
                    <button
                      key={choice.id}
                      onClick={() => dialogueState !== 'submitted' && setSelectedChoice(choice)}
                      disabled={dialogueState === 'submitted'}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs leading-relaxed transition-all flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{choice.text}</span>
                      {dialogueState === 'submitted' && choice.isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 ml-2" />}
                    </button>
                  );
                })}
              </div>

              {dialogueState === 'submitted' && selectedChoice && (
                <div className={`p-4 rounded-xl text-xs leading-relaxed ${selectedChoice.isCorrect ? 'bg-emerald-950/90 border border-emerald-500 text-emerald-200' : 'bg-rose-950/90 border border-rose-500 text-rose-200'}`}>
                  <p className="font-black flex items-center gap-1.5 mb-1 text-sm">
                    {selectedChoice.isCorrect ? <Sparkles className="w-4 h-4 text-emerald-400" /> : <AlertTriangle className="w-4 h-4 text-rose-400" />}
                    {selectedChoice.isCorrect ? 'Safe Legal Decision!' : 'Statutory Violation Warning'}
                  </p>
                  <p>{selectedChoice.feedback}</p>
                </div>
              )}

              <div className="flex justify-end pt-2">
                {dialogueState === 'talking' ? (
                  <button
                    onClick={handleSubmitChoice}
                    disabled={!selectedChoice}
                    className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-xl text-sm disabled:opacity-40 transition shadow-lg"
                  >
                    SUBMIT LEGAL ACTION
                  </button>
                ) : (
                  <button
                    onClick={handleFinishQuest}
                    className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl text-sm transition shadow-lg"
                  >
                    CLAIM XP & EXIT STAGE
                  </button>
                )}
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}