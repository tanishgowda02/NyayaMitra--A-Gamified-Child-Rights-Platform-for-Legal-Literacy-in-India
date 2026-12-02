// src/components/LevelMap.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, BookOpen, Gamepad2, Lock, Star, Sparkles, LockKeyhole, UserCheck } from 'lucide-react';

const STAGES = [
  { id: 1, zone: 1, title: "Safe Touch & Personal Boundaries", category: "POCSO & Personal Safety", type: "story", icon: Shield, points: 150, requiredStars: 0, color: "bg-rose-500 text-white shadow-rose-200" },
  { id: 2, zone: 1, title: "Cyber Privacy & Scam Spotter", category: "Digital Privacy & IT Act", type: "story", icon: BookOpen, points: 150, requiredStars: 1, color: "bg-amber-500 text-white shadow-amber-200" },
  { id: 3, zone: 1, title: "Cyber Shield Reflex Arena", category: "Zone 1 Boss Challenge", type: "arcade", icon: Gamepad2, points: 250, requiredStars: 2, color: "bg-purple-600 text-white shadow-purple-200" },
  { id: 4, zone: 2, title: "RTE Admission & Free Education Quest", category: "Right to Education (RTE Act Sec 14)", type: "story", icon: BookOpen, points: 200, requiredStars: 3, color: "bg-emerald-500 text-white shadow-emerald-200" },
  { id: 5, zone: 2, title: "Equal Classroom & Anti-Discrimination", category: "RTE Act & Child Protection", type: "story", icon: Shield, points: 200, requiredStars: 5, color: "bg-teal-500 text-white shadow-teal-200" },
  { id: 6, zone: 2, title: "Rights Defender Reflex Arena", category: "Zone 2 Boss Challenge", type: "arcade", icon: Gamepad2, points: 300, requiredStars: 7, color: "bg-indigo-600 text-white shadow-indigo-200" },
  { id: 7, zone: 3, title: "Data Shield & DPDP Privacy Rights", category: "Digital Personal Data Protection Act 2023", type: "story", icon: BookOpen, points: 250, requiredStars: 9, color: "bg-cyan-500 text-white shadow-cyan-200" },
  { id: 8, zone: 3, title: "Ultimate Justice Champion Arena", category: "Multi-Domain Grand Boss", type: "arcade", icon: Gamepad2, points: 500, requiredStars: 11, color: "bg-amber-600 text-white shadow-amber-200" },
];

export default function LevelMap({ onSelectQuest, userXP = 320, completedStages = { 1: 3 }, equippedItems = {} }) {
  const [selectedStage, setSelectedStage] = useState(STAGES[0]);

  const totalStars = Object.values(completedStages).reduce((a, b) => a + b, 0);
  const isZone2Unlocked = Boolean(completedStages[3]);

  // Extract equipped gear icons
  const hatItem = equippedItems.hat || equippedItems.headgear;
  const shieldItem = equippedItems.shield || equippedItems.accessory;
  const auraItem = equippedItems.aura || equippedItems.effect;

  const handleStageClick = (stage) => {
    if (totalStars >= stage.requiredStars) {
      setSelectedStage(stage);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-4 space-y-6">
      
      {/* Top Overworld HUD */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white flex flex-col md:flex-row justify-between items-center gap-4 shadow-2xl">
        <div>
          <span className="text-xs font-black text-amber-400 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            Interactive Learning Trail
          </span>
          <h1 className="text-3xl font-black mt-2">Nyaya Level Overworld</h1>
          <p className="text-xs text-slate-400 mt-1">Navigate the winding road, complete legal quests, and shatter arcade boss gates!</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          
          {/* EQUIPPED AVATAR DISPLAY CARD */}
          <div className="bg-slate-950 px-4 py-2.5 rounded-2xl border border-amber-500/30 flex items-center gap-3 shadow-lg">
            <div className="relative w-11 h-11 bg-amber-500 text-slate-950 rounded-xl flex items-center justify-center text-xl font-black shadow-md border border-amber-300">
              🏃‍♂️
              {hatItem && <span className="absolute -top-2 -right-1 text-xs">{hatItem.icon || '👑'}</span>}
              {shieldItem && <span className="absolute -bottom-1 -left-1 text-xs">{shieldItem.icon || '🛡️'}</span>}
            </div>
            <div>
              <div className="text-[10px] font-black uppercase text-amber-400 flex items-center gap-1">
                <UserCheck className="w-3 h-3" /> Equipped Champion
              </div>
              <div className="text-xs font-bold text-slate-200">
                {hatItem?.name || shieldItem?.name || "Junior Advocate"}
              </div>
            </div>
          </div>

          <div className="bg-slate-950 px-4 py-2.5 rounded-2xl border border-amber-500/30 text-center">
            <div className="text-[10px] font-black uppercase text-slate-400">Total XP</div>
            <div className="text-lg font-black text-amber-400 flex items-center gap-1 justify-center">
              <Sparkles className="w-4 h-4" /> {userXP}
            </div>
          </div>

          <div className="bg-slate-950 px-4 py-2.5 rounded-2xl border border-amber-500/30 text-center">
            <div className="text-[10px] font-black uppercase text-slate-400">Stars</div>
            <div className="text-lg font-black text-amber-400 flex items-center gap-1 justify-center">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> {totalStars} / 24
            </div>
          </div>

        </div>
      </div>

      {/* Main Map Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 bg-[#fdfbf7] border-2 border-amber-100 rounded-3xl p-8 relative shadow-lg overflow-hidden min-h-[580px]">
          <div 
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(#d97706 1px, transparent 1px)', backgroundSize: '24px 24px' }}
          />

          <div className="inline-block bg-amber-200/60 text-amber-900 border border-amber-300 px-3.5 py-1 rounded-full font-black text-xs uppercase tracking-wider mb-8 relative z-10 shadow-sm">
            📍 Zone 1: Cyber Village
          </div>

          <div className="space-y-8 relative z-10">
            {STAGES.slice(0, 3).map((stage) => {
              const isUnlocked = totalStars >= stage.requiredStars;
              const starsEarned = completedStages[stage.id] || 0;
              const isSelected = selectedStage?.id === stage.id;

              return (
                <div key={stage.id} className="flex items-center gap-5">
                  <motion.button
                    whileHover={{ scale: isUnlocked ? 1.08 : 1 }}
                    whileTap={{ scale: isUnlocked ? 0.95 : 1 }}
                    onClick={() => handleStageClick(stage)}
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center relative shadow-md transition-all ${
                      isUnlocked ? `${stage.color} cursor-pointer` : 'bg-slate-200 text-slate-400 border border-slate-300 cursor-not-allowed'
                    } ${isSelected ? 'ring-4 ring-amber-500 ring-offset-2' : ''}`}
                  >
                    {isUnlocked ? <stage.icon className="w-8 h-8" /> : <Lock className="w-6 h-6" />}
                    <span className="absolute -top-1 -right-1 bg-slate-900 text-white font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                      {stage.id}
                    </span>
                  </motion.button>

                  <div className="flex-1">
                    <h3 className={`font-black text-sm ${isUnlocked ? 'text-slate-900' : 'text-slate-400'}`}>
                      {stage.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">{stage.category}</p>
                    <div className="flex gap-1 mt-1">
                      {[1, 2, 3].map((star) => (
                        <Star key={star} className={`w-4 h-4 ${star <= starsEarned ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}`} />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Checkpoint Bridge */}
            <div className="my-6 p-4 rounded-2xl bg-amber-50/80 border-2 border-dashed border-amber-300 text-center relative z-10">
              <div className="flex items-center justify-center gap-2 text-xs font-black uppercase text-amber-800">
                <LockKeyhole className="w-4 h-4 text-amber-600" />
                {isZone2Unlocked ? "Zone 2 Gate Lowered!" : "Justice Gate Checkpoint (Zone 2)"}
              </div>
              <p className="text-[11px] text-amber-700/80 mt-1 font-medium">
                {isZone2Unlocked ? "Bridge unlocked! Cross into the Rights & Education District." : "Shatter Stage 3 Cyber Shield Arcade to unlock!"}
              </p>
            </div>

            {/* Zone 2 & 3 Stages */}
            {STAGES.slice(3).map((stage) => {
              const isUnlocked = isZone2Unlocked && totalStars >= stage.requiredStars;
              const isSelected = selectedStage?.id === stage.id;

              return (
                <div key={stage.id} className="flex items-center gap-5">
                  <motion.button
                    whileHover={{ scale: isUnlocked ? 1.08 : 1 }}
                    onClick={() => isUnlocked && handleStageClick(stage)}
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center relative shadow-md transition-all ${
                      isUnlocked ? `${stage.color} cursor-pointer` : 'bg-slate-200 text-slate-400 border border-slate-300 cursor-not-allowed'
                    } ${isSelected ? 'ring-4 ring-amber-500 ring-offset-2' : ''}`}
                  >
                    {isUnlocked ? <stage.icon className="w-8 h-8" /> : <Lock className="w-6 h-6" />}
                    <span className="absolute -top-1 -right-1 bg-slate-900 text-white font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                      {stage.id}
                    </span>
                  </motion.button>

                  <div>
                    <h3 className={`font-black text-sm ${isUnlocked ? 'text-slate-900' : 'text-slate-400'}`}>
                      {stage.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">{stage.category}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Stage Panel */}
        {selectedStage && (
          <div className="bg-white border-2 border-slate-100 rounded-3xl p-6 shadow-xl sticky top-6 text-slate-900">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-black uppercase text-amber-700 bg-amber-100 px-3 py-1 rounded-full border border-amber-200">
                Zone {selectedStage.zone} Level
              </span>
              <span className="text-xs font-black text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                +{selectedStage.points} XP
              </span>
            </div>

            <h2 className="text-2xl font-black mt-3 text-slate-900">{selectedStage.title}</h2>
            <p className="text-xs text-slate-500 font-medium mt-1 uppercase tracking-wider">{selectedStage.category}</p>

            <button
              onClick={() => onSelectQuest(selectedStage)}
              className="w-full mt-6 py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-2xl text-base shadow-lg transition-transform active:scale-95"
            >
              {selectedStage.type === 'arcade' ? '🎮 Launch Arcade Challenge' : '▶ Start Story Quest'}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}