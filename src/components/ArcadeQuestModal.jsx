// src/components/ArcadeQuestModal.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Gamepad2, Zap, Flame, Trophy } from 'lucide-react';

const DEFAULT_THREATS = [
  { id: 'safe1', label: '🔒 Strong Password', isSafe: true, color: 'bg-emerald-500 border-emerald-300' },
  { id: 'safe2', label: '🛡️ 2FA Enabled', isSafe: true, color: 'bg-teal-500 border-teal-300' },
  { id: 'safe3', label: '📞 Helpline 1098', isSafe: true, color: 'bg-blue-500 border-blue-300' },
  { id: 'threat1', label: '⚠️ Free Robux Scam', isSafe: false, color: 'bg-rose-500 border-rose-300' },
  { id: 'threat2', label: '👾 Fake Virus Alert', isSafe: false, color: 'bg-purple-600 border-purple-300' },
  { id: 'threat3', label: '🎣 Phishing Link', isSafe: false, color: 'bg-amber-600 border-amber-300' },
];

export default function ArcadeQuestModal({ quest, onClose, onAddXP }) {
  const [gameState, setGameState] = useState('idle'); // 'idle' | 'playing' | 'ended'
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [targets, setTargets] = useState([]);

  if (!quest) return null;

  // Use domain-specific threat pool if defined in the quest object, else fallback to DEFAULT_THREATS
  const activeThreats = quest?.threatPool || DEFAULT_THREATS;

  // Game Loop Timer
  useEffect(() => {
    if (gameState !== 'playing') return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setGameState('ended');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState]);

  // Target Spawner
  useEffect(() => {
    if (gameState !== 'playing') return;

    const spawner = setInterval(() => {
      const randomType = activeThreats[Math.floor(Math.random() * activeThreats.length)];
      const newItem = {
        instanceId: Date.now() + Math.random(),
        ...randomType,
        x: Math.floor(Math.random() * 70) + 10, // 10% to 80% left
      };

      setTargets((prev) => [...prev.slice(-6), newItem]); // Max 7 targets at once
    }, 900);

    return () => clearInterval(spawner);
  }, [gameState, activeThreats]);

  const handleStartGame = () => {
    setScore(0);
    setCombo(0);
    setTimeLeft(20);
    setTargets([]);
    setGameState('playing');
  };

  const handleHit = (target) => {
    // Remove hit target
    setTargets((prev) => prev.filter((t) => t.instanceId !== target.instanceId));

    if (target.isSafe) {
      setScore((s) => s + 50 * (combo + 1));
      setCombo((c) => c + 1);
    } else {
      setScore((s) => Math.max(0, s - 30));
      setCombo(0); // Reset combo on hit error
    }
  };

  const handleFinish = () => {
    if (score > 0) onAddXP((quest.points || 200) + Math.floor(score / 2));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border-2 border-purple-500/40 w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden relative text-white">
        
        {/* Arcade Top Bar */}
        <div className="bg-slate-800/90 px-6 py-4 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center gap-2 text-purple-400 font-black tracking-wide text-sm uppercase">
            <Gamepad2 className="w-5 h-5 animate-pulse" /> Arcade Reflex Arena
          </div>
          <button onClick={onClose} className="p-1 rounded-full bg-slate-700 hover:bg-slate-600">
            <X className="w-5 h-5 text-slate-300" />
          </button>
        </div>

        {/* START SCREEN */}
        {gameState === 'idle' && (
          <div className="p-8 text-center space-y-6">
            <div className="w-20 h-20 bg-purple-500/20 text-purple-400 rounded-3xl flex items-center justify-center mx-auto border border-purple-500/40 shadow-lg shadow-purple-500/20">
              <Zap className="w-10 h-10" />
            </div>
            <div>
              <h2 className="text-3xl font-black">{quest.title}</h2>
              <p className="text-slate-400 text-sm mt-2 max-w-sm mx-auto">
                Tap <span className="text-emerald-400 font-bold">Legal Rights & Safe Badges</span> to score points! Avoid or tap away <span className="text-rose-400 font-bold">Violations & Scams</span>!
              </p>
            </div>
            <button
              onClick={handleStartGame}
              className="w-full py-4 bg-purple-600 hover:bg-purple-500 font-black rounded-2xl shadow-lg shadow-purple-600/30 text-lg transition-transform active:scale-95"
            >
              START ARCADE (20s)
            </button>
          </div>
        )}

        {/* PLAYING SCREEN */}
        {gameState === 'playing' && (
          <div className="p-6 relative min-h-[420px] flex flex-col justify-between overflow-hidden">
            {/* HUD Header */}
            <div className="flex justify-between items-center bg-slate-800/80 p-3 rounded-2xl border border-slate-700 z-20">
              <div>
                <div className="text-[10px] uppercase text-slate-400 font-black">Score</div>
                <div className="text-2xl font-black text-amber-400">{score}</div>
              </div>
              <div className="flex items-center gap-1 text-purple-400 font-black text-xs bg-purple-950/60 px-3 py-1.5 rounded-xl border border-purple-800">
                <Flame className="w-4 h-4 fill-purple-400" /> Combo x{combo + 1}
              </div>
              <div className="text-right">
                <div className="text-[10px] uppercase text-slate-400 font-black">Time Left</div>
                <div className="text-2xl font-black text-rose-400">{timeLeft}s</div>
              </div>
            </div>

            {/* Falling Animated Targets Playground */}
            <div className="relative flex-1 my-4 h-[300px] overflow-hidden rounded-2xl bg-slate-950/50 border border-slate-800">
              <AnimatePresence>
                {targets.map((target) => (
                  <motion.button
                    key={target.instanceId}
                    initial={{ y: -40, opacity: 0, scale: 0.8 }}
                    animate={{ y: 260, opacity: 1, scale: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 3.5, ease: 'linear' }}
                    onClick={() => handleHit(target)}
                    style={{ left: `${target.x}%` }}
                    className={`absolute z-10 px-3.5 py-2 rounded-2xl border-2 font-extrabold text-xs shadow-lg text-white ${target.color} active:scale-90 transition-transform`}
                  >
                    {target.label}
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* END SCREEN */}
        {gameState === 'ended' && (
          <div className="p-8 text-center space-y-6">
            <div className="w-20 h-20 bg-amber-500/20 text-amber-400 rounded-3xl flex items-center justify-center mx-auto border border-amber-500/40">
              <Trophy className="w-10 h-10" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-white">Stage Complete!</h2>
              <p className="text-slate-400 text-sm mt-1">Arcade Score: <span className="text-amber-400 font-bold text-lg">{score} pts</span></p>
            </div>
            <button
              onClick={handleFinish}
              className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-2xl text-lg transition-transform active:scale-95"
            >
              CLAIM REWARDS & EXIT
            </button>
          </div>
        )}

      </div>
    </div>
  );
}