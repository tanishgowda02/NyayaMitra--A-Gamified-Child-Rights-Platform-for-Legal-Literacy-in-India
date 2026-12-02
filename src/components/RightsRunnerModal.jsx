// src/components/RightsRunnerModal.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, Gamepad2, Zap, Flame, Trophy, ChevronLeft, ChevronRight, CheckCircle2, AlertTriangle, BookOpen } from 'lucide-react';

const DEFAULT_ITEMS = [
  { id: 's1', label: 'FREE TEXTBOOKS', statute: 'RTE Act Sec 3', isSafe: true, icon: '📚', color: '#10b981', tip: 'Education is free and compulsory for ages 6-14.' },
  { id: 's2', label: '25% EWS SEAT', statute: 'RTE Reserved', isSafe: true, icon: '🎓', color: '#14b8a6', tip: 'Private schools must reserve 25% seats for disadvantaged groups.' },
  { id: 's3', label: '1098 HELPLINE', statute: 'Childline SOS', isSafe: true, icon: '📞', color: '#3b82f6', tip: 'Toll-free 24/7 national emergency line for children.' },
  { id: 't1', label: 'CAPITATION FEE', statute: 'RTE Sec 13 Violation', isSafe: false, icon: '💸', color: '#f43f5e', tip: 'Demanding capitation or donation fees during school admission is illegal.' },
  { id: 't2', label: 'DENIED ADMISSION', statute: 'RTE Sec 14 Violation', isSafe: false, icon: '❌', color: '#a855f7', tip: 'No child can be denied school entry due to lack of birth certificate.' },
  { id: 't3', label: 'PHISHING LINK', statute: 'IT Act Sec 66D', isSafe: false, icon: '⚠️', color: '#f59e0b', tip: 'Never click suspicious links or share OTP passwords online.' },
];

const playSoundFX = (type) => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    if (type === 'score') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } else if (type === 'hazard') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    }
  } catch (e) {
    // Audio context fallback
  }
};

export default function RightsRunnerModal({ quest, onClose, onAddXP }) {
  const [gameState, setGameState] = useState('idle'); // 'idle' | 'playing' | 'ended'
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const [shakeCanvas, setShakeCanvas] = useState(false);

  // Track caught safe badges and hit hazards for score summary
  const [gameSummary, setGameSummary] = useState({ collectedSafe: [], hitHazards: [] });

  const canvasRef = useRef(null);
  const activePool = quest?.threatPool || DEFAULT_ITEMS;

  const engineRef = useRef({
    lane: 1,
    targetX: 0.5,
    currentX: 0.5,
    items: [],
    particles: [],
    roadOffset: 0,
    score: 0,
    combo: 0,
    lastSpawn: 0,
    floatingTexts: [],
    collectedSafe: [],
    hitHazards: []
  });

  const moveLane = useCallback((direction) => {
    if (gameState !== 'playing') return;
    const currentLane = engineRef.current.lane;
    const newLane = direction === 'left' ? Math.max(0, currentLane - 1) : Math.min(2, currentLane + 1);
    engineRef.current.lane = newLane;
  }, [gameState]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') moveLane('left');
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') moveLane('right');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [moveLane]);

  // Game Timer
  useEffect(() => {
    if (gameState !== 'playing') return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          // Transfer summary logs to state
          setGameSummary({
            collectedSafe: [...engineRef.current.collectedSafe],
            hitHazards: [...engineRef.current.hitHazards]
          });
          setGameState('ended');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [gameState]);

  // 60 FPS Render Loop
  useEffect(() => {
    if (gameState !== 'playing') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    engineRef.current = {
      lane: 1,
      targetX: 0.5,
      currentX: 0.5,
      items: [],
      particles: [],
      roadOffset: 0,
      score: 0,
      combo: 0,
      lastSpawn: Date.now(),
      floatingTexts: [],
      collectedSafe: [],
      hitHazards: []
    };

    const render = () => {
      const engine = engineRef.current;
      const width = canvas.width;
      const height = canvas.height;
      const now = Date.now();

      // Clear Screen
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, '#020617');
      bgGrad.addColorStop(0.35, '#0f172a');
      bgGrad.addColorStop(1, '#020617');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Horizon Lines
      const horizonY = height * 0.32;
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.2)';
      ctx.lineWidth = 1;
      for (let i = -width; i < width * 2; i += 50) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(width / 2 + (i - width / 2) * 0.1, horizonY);
        ctx.stroke();
      }

      // 3D Road
      const roadTopW = width * 0.22;
      const roadBotW = width * 0.88;
      const roadTopX = (width - roadTopW) / 2;
      const roadBotX = (width - roadBotW) / 2;

      const roadGrad = ctx.createLinearGradient(0, horizonY, 0, height);
      roadGrad.addColorStop(0, '#1e1b4b');
      roadGrad.addColorStop(1, '#090d16');
      ctx.fillStyle = roadGrad;

      ctx.beginPath();
      ctx.moveTo(roadTopX, horizonY);
      ctx.lineTo(roadTopX + roadTopW, horizonY);
      ctx.lineTo(roadBotX + roadBotW, height);
      ctx.lineTo(roadBotX, height);
      ctx.closePath();
      ctx.fill();

      // Road Borders
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(roadTopX, horizonY);
      ctx.lineTo(roadBotX, height);
      ctx.moveTo(roadTopX + roadTopW, horizonY);
      ctx.lineTo(roadBotX + roadBotW, height);
      ctx.stroke();

      // Dashed Line Speed Scroll
      engine.roadOffset = (engine.roadOffset + 9) % 40;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.setLineDash([18, 22]);
      ctx.lineDashOffset = -engine.roadOffset;

      for (let l = 1; l <= 2; l++) {
        const laneTopX = roadTopX + (roadTopW / 3) * l;
        const laneBotX = roadBotX + (roadBotW / 3) * l;
        ctx.beginPath();
        ctx.moveTo(laneTopX, horizonY);
        ctx.lineTo(laneBotX, height);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Spawner
      if (now - engine.lastSpawn > 900) {
        const itemTemplate = activePool[Math.floor(Math.random() * activePool.length)];
        const targetLane = Math.floor(Math.random() * 3);
        engine.items.push({
          ...itemTemplate,
          lane: targetLane,
          z: 0,
          id: Math.random()
        });
        engine.lastSpawn = now;
      }

      const laneWidthAtZ = (z) => {
        const currentTopW = roadTopW + (roadBotW - roadTopW) * z;
        const currentLeftX = (width - currentTopW) / 2;
        return { currentTopW, currentLeftX };
      };

      for (let i = engine.items.length - 1; i >= 0; i--) {
        const item = engine.items[i];
        item.z += 0.018;

        const y = horizonY + (height - horizonY) * item.z;
        const { currentTopW, currentLeftX } = laneWidthAtZ(item.z);
        const laneX = currentLeftX + (currentTopW / 3) * item.lane + currentTopW / 6;

        const scale = 0.35 + item.z * 0.9;
        const cardW = 120 * scale;
        const cardH = 60 * scale;

        ctx.save();
        ctx.translate(laneX, y);

        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.beginPath();
        ctx.ellipse(0, cardH / 2 + 6, cardW * 0.4, 10 * scale, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = item.isSafe ? '#064e3b' : '#4c0519';
        ctx.strokeStyle = item.color;
        ctx.lineWidth = 3.5 * scale;
        ctx.beginPath();
        ctx.roundRect(-cardW / 2, -cardH / 2, cardW, cardH, 12 * scale);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${Math.max(11, Math.floor(15 * scale))}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${item.icon} ${item.label}`, 0, 0);

        ctx.restore();

        // Collision Check
        if (item.z >= 0.82 && item.z <= 0.95) {
          if (item.lane === engine.lane) {
            if (item.isSafe) {
              playSoundFX('score');
              engine.combo += 1;
              const pointsEarned = 50 * engine.combo;
              engine.score += pointsEarned;
              setScore(engine.score);
              setCombo(engine.combo);

              // Log item for summary
              if (!engine.collectedSafe.some((x) => x.label === item.label)) {
                engine.collectedSafe.push(item);
              }

              for (let p = 0; p < 15; p++) {
                engine.particles.push({
                  x: laneX,
                  y: y,
                  vx: (Math.random() - 0.5) * 10,
                  vy: (Math.random() - 0.5) * 10 - 4,
                  color: item.color,
                  alpha: 1,
                  size: Math.random() * 7 + 3
                });
              }

              engine.floatingTexts.push({
                text: `+${pointsEarned} ${item.label}`,
                x: laneX,
                y: y - 25,
                alpha: 1,
                color: '#34d399'
              });
            } else {
              playSoundFX('hazard');
              engine.combo = 0;
              engine.score = Math.max(0, engine.score - 40);
              setScore(engine.score);
              setCombo(0);

              // Log hit hazard for summary
              if (!engine.hitHazards.some((x) => x.label === item.label)) {
                engine.hitHazards.push(item);
              }

              // Canvas-only shake (modal window remains fixed)
              setShakeCanvas(true);
              setTimeout(() => setShakeCanvas(false), 200);

              engine.floatingTexts.push({
                text: `-40 ${item.label}`,
                x: laneX,
                y: y - 25,
                alpha: 1,
                color: '#f43f5e'
              });
            }

            engine.items.splice(i, 1);
            continue;
          }
        }

        if (item.z > 1.05) {
          engine.items.splice(i, 1);
        }
      }

      // Smooth Player Movement
      const targetLaneXPercent = [0.18, 0.5, 0.82][engine.lane];
      engine.currentX += (targetLaneXPercent - engine.currentX) * 0.22;
      const playerX = roadBotX + roadBotW * engine.currentX;
      const playerY = height - 60;

      const bounce = Math.sin(now / 80) * 5;

      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.beginPath();
      ctx.ellipse(playerX, playerY + 26, 32, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(playerX, playerY + bounce);

      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 22px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🏃‍♂️', 0, 2);

      ctx.restore();

      // Visual FX Particles
      for (let p = engine.particles.length - 1; p >= 0; p--) {
        const pt = engine.particles[p];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.alpha -= 0.028;

        if (pt.alpha <= 0) {
          engine.particles.splice(p, 1);
          continue;
        }

        ctx.fillStyle = pt.color;
        ctx.globalAlpha = pt.alpha;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }

      // Floating Action Text
      for (let ft = engine.floatingTexts.length - 1; ft >= 0; ft--) {
        const textObj = engine.floatingTexts[ft];
        textObj.y -= 1.8;
        textObj.alpha -= 0.022;

        if (textObj.alpha <= 0) {
          engine.floatingTexts.splice(ft, 1);
          continue;
        }

        ctx.fillStyle = textObj.color;
        ctx.globalAlpha = textObj.alpha;
        ctx.font = 'bold 17px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(textObj.text, textObj.x, textObj.y);
        ctx.globalAlpha = 1.0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, [gameState, activePool]);

  const handleStartGame = () => {
    setScore(0);
    setCombo(0);
    setTimeLeft(25);
    setGameState('playing');
  };

  const handleFinish = () => {
    if (score > 0) onAddXP((quest?.points || 250) + Math.floor(score / 2));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-slate-950/85 backdrop-blur-md">
      {/* Outer Modal Container is Fixed (No Bounce Window Movement) */}
      <div className="bg-slate-900 border-2 border-amber-500/40 w-full max-w-4xl max-h-[92vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col text-white">
        
        {/* Top Header */}
        <div className="bg-slate-800/90 px-6 py-4 flex items-center justify-between border-b border-slate-700 shrink-0">
          <div className="flex items-center gap-2 text-amber-400 font-black tracking-wide text-sm uppercase">
            <Gamepad2 className="w-5 h-5 animate-pulse text-amber-400" /> 3D Rights Runner Arena
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-slate-700 hover:bg-slate-600 transition">
            <X className="w-5 h-5 text-slate-300" />
          </button>
        </div>

        {/* START SCREEN */}
        {gameState === 'idle' && (
          <div className="p-10 text-center space-y-6 my-auto">
            <div className="w-24 h-24 bg-amber-500/20 text-amber-400 rounded-3xl flex items-center justify-center mx-auto border border-amber-500/40 shadow-lg shadow-amber-500/20">
              <Zap className="w-12 h-12" />
            </div>
            <div>
              <h2 className="text-3xl font-black">{quest?.title || "3D Rights Runner"}</h2>
              <p className="text-slate-400 text-sm mt-2 max-w-md mx-auto leading-relaxed">
                Use <span className="text-amber-400 font-bold">LEFT / RIGHT Arrows</span> to switch lanes! Catch <span className="text-emerald-400 font-bold">Legal Badges</span> and dodge <span className="text-rose-400 font-bold">Violations</span>!
              </p>
            </div>
            <button
              onClick={handleStartGame}
              className="px-10 py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-2xl shadow-lg shadow-amber-500/20 text-lg transition-transform active:scale-95"
            >
              LAUNCH ARCADE RUNNER (25s)
            </button>
          </div>
        )}

        {/* PLAYING SCREEN */}
        {gameState === 'playing' && (
          <div className="p-6 relative flex-1 flex flex-col items-center bg-slate-950 overflow-y-auto">
            
            {/* Top HUD */}
            <div className="w-full flex justify-between items-center bg-slate-900/90 p-4 rounded-2xl border border-slate-800 mb-4">
              <div>
                <div className="text-xs uppercase text-slate-400 font-black">Score</div>
                <div className="text-2xl font-black text-amber-400">{score}</div>
              </div>
              <div className="flex items-center gap-1.5 text-amber-400 font-black text-sm bg-amber-950/60 px-4 py-1.5 rounded-xl border border-amber-800/50">
                <Flame className="w-5 h-5 fill-amber-400" /> Combo x{combo + 1}
              </div>
              <div className="text-right">
                <div className="text-xs uppercase text-slate-400 font-black">Time Left</div>
                <div className="text-2xl font-black text-rose-400">{timeLeft}s</div>
              </div>
            </div>

            {/* Canvas Runner Viewport (Canvas shakes on hazard hit instead of window) */}
            <div className={`relative rounded-2xl overflow-hidden border-2 border-amber-500/30 shadow-2xl flex justify-center w-full bg-slate-950 transition-transform ${shakeCanvas ? 'translate-x-1 -translate-y-1' : ''}`}>
              <canvas
                ref={canvasRef}
                width={720}
                height={380}
                className="w-full max-w-[720px] h-[320px] md:h-[380px] block bg-slate-950"
              />
            </div>

            {/* Directional Controls */}
            <div className="w-full max-w-[720px] flex gap-4 mt-4">
              <button
                onClick={() => moveLane('left')}
                className="flex-1 py-4 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 rounded-2xl border border-slate-700 flex items-center justify-center gap-2 font-black text-sm transition"
              >
                <ChevronLeft className="w-5 h-5 text-amber-400" /> Switch Left (◄)
              </button>
              <button
                onClick={() => moveLane('right')}
                className="flex-1 py-4 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 rounded-2xl border border-slate-700 flex items-center justify-center gap-2 font-black text-sm transition"
              >
                Switch Right (►) <ChevronRight className="w-5 h-5 text-amber-400" />
              </button>
            </div>

          </div>
        )}

        {/* END SCREEN: SCORE SUMMARY & EDUCATIONAL RECAP */}
        {gameState === 'ended' && (
          <div className="p-6 md:p-8 space-y-6 flex-1 overflow-y-auto bg-slate-950">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-amber-500/20 text-amber-400 rounded-2xl flex items-center justify-center mx-auto border border-amber-500/40">
                <Trophy className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-black text-white">Track Completed!</h2>
              <p className="text-slate-400 text-xs">
                Runner Score: <span className="text-amber-400 font-black text-base">{score} pts</span>
              </p>
            </div>

            {/* Educational Breakdown Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              
              {/* Collected Legal Rights */}
              <div className="bg-emerald-950/60 border border-emerald-500/40 p-4 rounded-2xl space-y-3">
                <div className="text-xs font-black uppercase text-emerald-400 flex items-center gap-1.5 border-b border-emerald-800/60 pb-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Legal Rights Collected
                </div>
                {gameSummary.collectedSafe.length > 0 ? (
                  <div className="space-y-2">
                    {gameSummary.collectedSafe.map((item) => (
                      <div key={item.id} className="bg-emerald-900/40 p-2.5 rounded-xl border border-emerald-500/30 text-xs">
                        <div className="font-bold text-emerald-200">{item.icon} {item.label}</div>
                        <div className="text-[10px] text-emerald-400 font-semibold">{item.statute || item.subText}</div>
                        <p className="text-[11px] text-emerald-300/80 mt-1">{item.tip || "Valid statutory right protected under Indian law."}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic">No legal badges collected in this run.</p>
                )}
              </div>

              {/* Hit Illegal Hazards */}
              <div className="bg-rose-950/60 border border-rose-500/40 p-4 rounded-2xl space-y-3">
                <div className="text-xs font-black uppercase text-rose-400 flex items-center gap-1.5 border-b border-rose-800/60 pb-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400" /> Hazards Encountered (To Avoid)
                </div>
                {gameSummary.hitHazards.length > 0 ? (
                  <div className="space-y-2">
                    {gameSummary.hitHazards.map((item) => (
                      <div key={item.id} className="bg-rose-900/40 p-2.5 rounded-xl border border-rose-500/30 text-xs">
                        <div className="font-bold text-rose-200">{item.icon} {item.label}</div>
                        <div className="text-[10px] text-rose-400 font-semibold">{item.statute || item.subText}</div>
                        <p className="text-[11px] text-rose-300/80 mt-1">{item.tip || "Statutory violation. Always report to authorities or Childline 1098."}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-emerald-400 font-bold">Perfect Run! Zero hazards hit!</p>
                )}
              </div>

            </div>

            <button
              onClick={handleFinish}
              className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-2xl text-base shadow-lg transition-transform active:scale-95"
            >
              CLAIM REWARDS & EXIT
            </button>
          </div>
        )}

      </div>
    </div>
  );
}