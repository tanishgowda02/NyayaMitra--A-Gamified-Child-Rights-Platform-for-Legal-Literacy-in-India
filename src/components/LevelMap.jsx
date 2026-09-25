import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, 
  BookOpen, 
  Gamepad2, 
  HeartHandshake, 
  Lock, 
  Scale, 
  Star, 
  Play, 
  CheckCircle2, 
  Sparkles,
  Trophy,
  MapPin
} from 'lucide-react';

const levelNodes = [
  {
    id: 1,
    title: "Safe Touch & Personal Boundaries",
    region: "Zone 1: Cyber Village",
    category: "POCSO & Personal Safety",
    points: 150,
    status: "unlocked",
    stars: 3,
    type: "story",
    position: "left",
    icon: ShieldAlert,
    color: "bg-rose-500 text-white border-rose-300",
    shadowColor: "shadow-rose-500/30",
    glowColor: "ring-rose-400"
  },
  {
    id: 2,
    title: "Right to Free Education",
    region: "Zone 1: Cyber Village",
    category: "RTE Act 2009",
    points: 120,
    status: "unlocked",
    stars: 2,
    type: "story",
    position: "center",
    icon: BookOpen,
    color: "bg-amber-500 text-white border-amber-300",
    shadowColor: "shadow-amber-500/30",
    glowColor: "ring-amber-400"
  },
  {
    id: 3,
    title: "Cyber Shield Rapid Reflexes",
    region: "SPECIAL BOSS STAGE",
    category: "Timed Arcade Mini-Game",
    points: 250,
    status: "unlocked",
    stars: 0,
    type: "arcade",
    position: "right",
    icon: Gamepad2,
    color: "bg-purple-600 text-white border-purple-300",
    shadowColor: "shadow-purple-500/40",
    glowColor: "ring-purple-400"
  },
  {
    id: 4,
    title: "Child Labor & Workplace Protection",
    region: "Zone 2: Rights District",
    category: "Child Labor Laws",
    points: 180,
    status: "locked",
    stars: 0,
    type: "story",
    position: "center",
    icon: HeartHandshake,
    color: "bg-emerald-500 text-white border-emerald-300",
    shadowColor: "shadow-emerald-500/30",
    glowColor: "ring-emerald-400"
  },
  {
    id: 5,
    title: "Digital Data & Privacy Rights",
    region: "Zone 2: Rights District",
    category: "DPDP Act 2023",
    points: 160,
    status: "locked",
    stars: 0,
    type: "story",
    position: "left",
    icon: Lock,
    color: "bg-teal-500 text-white border-teal-300",
    shadowColor: "shadow-teal-500/30",
    glowColor: "ring-teal-400"
  },
  {
    id: 6,
    title: "Juvenile Rights & Civic Duty",
    region: "Zone 3: Justice Summit",
    category: "Youth Justice & Duties",
    points: 300,
    status: "locked",
    stars: 0,
    type: "boss",
    position: "center",
    icon: Scale,
    color: "bg-blue-600 text-white border-blue-300",
    shadowColor: "shadow-blue-500/40",
    glowColor: "ring-blue-400"
  }
];

export default function LevelMap({ onSelectQuest, userXP = 320 }) {
  const [selectedNode, setSelectedNode] = useState(levelNodes[0]);

  return (
    <section id="quests" className="py-12 px-4 max-w-6xl mx-auto">
      {/* Map Banner Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 mb-8 shadow-2xl border border-amber-500/20 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-amber-400/20 text-amber-300 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full border border-amber-400/30 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Interactive Learning Trail
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Nyaya Level Overworld
            </h2>
            <p className="text-slate-300 text-sm mt-1 max-w-lg font-medium">
              Navigate the winding road, complete legal quests, and unlock special Arcade Boss Stages!
            </p>
          </div>

          {/* User XP Badge */}
          <div className="flex items-center gap-4 bg-slate-800/80 p-3.5 rounded-2xl border border-slate-700/80 shrink-0">
            <div className="text-center px-3 border-r border-slate-700">
              <div className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Total XP</div>
              <div className="text-xl font-black text-amber-400">⚡ {userXP}</div>
            </div>
            <div className="text-center px-3">
              <div className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Stars Earned</div>
              <div className="text-xl font-black text-yellow-300 flex items-center justify-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> 5 / 18
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Map Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Scalable SVG Curve Map Path (7 Cols) */}
        <div className="lg:col-span-7 bg-amber-50/60 p-6 sm:p-8 rounded-3xl border border-amber-200/80 relative overflow-hidden min-h-[660px] flex flex-col justify-between">
          <div className="absolute inset-0 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />

          {/* Scalable SVG Path - Coordinates mapped to relative % of viewBox 0 0 100 100 */}
          <svg 
            className="absolute inset-0 w-full h-full pointer-events-none" 
            viewBox="0 0 100 100" 
            preserveAspectRatio="none"
          >
            <path
              d="M 22 8 C 22 17, 50 17, 50 26 C 50 35, 78 35, 78 44 C 78 53, 50 53, 50 62 C 50 71, 22 71, 22 80 C 22 89, 50 89, 50 96"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="4"
              strokeDasharray="6 4"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Zone Marker 1 */}
          <div className="relative z-10 flex items-center gap-2 bg-amber-200/90 text-amber-950 font-black text-[11px] px-3.5 py-1 rounded-full border border-amber-300/80 w-fit mx-auto shadow-2xs">
            <MapPin className="w-3.5 h-3.5 text-amber-800" /> ZONE 1: CYBER VILLAGE
          </div>

          {/* Node Buttons Grid */}
          <div className="relative z-10 my-auto py-4 space-y-8">
            {levelNodes.map((node) => {
              const Icon = node.icon;
              const isSelected = selectedNode?.id === node.id;
              const isLocked = node.status === 'locked';

              // Relative Percentage Horizontal Positioning matching the SVG Curve
              let posStyle = "justify-center";
              if (node.position === "left") posStyle = "justify-start pl-[16%]";
              if (node.position === "right") posStyle = "justify-end pr-[16%]";

              return (
                <div key={node.id} className={`w-full flex items-center ${posStyle}`}>
                  <div className="relative group">
                    <motion.button
                      whileHover={{ scale: isLocked ? 1 : 1.1 }}
                      whileTap={{ scale: isLocked ? 1 : 0.95 }}
                      onClick={() => setSelectedNode(node)}
                      className={`relative z-10 w-20 h-20 rounded-3xl border-4 flex flex-col items-center justify-center shadow-lg transition-all ${node.color} ${node.shadowColor} ${
                        isSelected ? `ring-4 ${node.glowColor} ring-offset-2 scale-105` : ''
                      } ${isLocked ? 'opacity-50 cursor-not-allowed bg-slate-400 border-slate-300' : ''}`}
                    >
                      {isLocked ? (
                        <Lock className="w-8 h-8 text-slate-200" />
                      ) : (
                        <>
                          <Icon className="w-8 h-8" />
                          {node.type === 'arcade' && (
                            <span className="text-[9px] font-black uppercase bg-purple-950 text-purple-200 px-1.5 py-0.5 rounded-full mt-0.5">
                              Arcade
                            </span>
                          )}
                        </>
                      )}
                    </motion.button>

                    {/* Star Rating Badge */}
                    {!isLocked && (
                      <div className="flex items-center justify-center gap-0.5 mt-2 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-full border border-amber-200 shadow-2xs w-fit mx-auto">
                        {[1, 2, 3].map((starIdx) => (
                          <Star 
                            key={starIdx} 
                            className={`w-3 h-3 ${starIdx <= node.stars ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}`} 
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Zone Marker 2 */}
          <div className="relative z-10 flex items-center gap-2 bg-emerald-200/90 text-emerald-950 font-black text-[11px] px-3.5 py-1 rounded-full border border-emerald-300/80 w-fit mx-auto shadow-2xs">
            <MapPin className="w-3.5 h-3.5 text-emerald-800" /> ZONE 2: RIGHTS DISTRICT
          </div>
        </div>

        {/* Right: Selected Node Details Card (5 Cols) */}
        <div className="lg:col-span-5 sticky top-24">
          {selectedNode && (
            <motion.div 
              key={selectedNode.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-200 shadow-xl relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-black uppercase tracking-wider text-amber-900 bg-amber-100 px-3 py-1 rounded-full border border-amber-300/60">
                  {selectedNode.region}
                </span>
                <span className="text-xs font-bold text-amber-700 flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                  <Sparkles className="w-3.5 h-3.5" /> +{selectedNode.points} XP
                </span>
              </div>

              <h3 className="text-2xl font-black text-slate-900 mb-2">
                {selectedNode.title}
              </h3>

              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-6">
                Category: {selectedNode.category}
              </p>

              {/* Status Banner */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 mb-6 flex items-center gap-3">
                {selectedNode.status === 'locked' ? (
                  <>
                    <div className="p-2 bg-slate-200 text-slate-600 rounded-xl">
                      <Lock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800">Stage Locked</h4>
                      <p className="text-xs text-slate-500">Complete previous stages to unlock.</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="p-2 bg-emerald-100 text-emerald-800 rounded-xl">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Stage Unlocked</h4>
                      <p className="text-xs text-slate-600 font-medium">Ready to play scenario & earn badges.</p>
                    </div>
                  </>
                )}
              </div>

              {/* Rewards Preview */}
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Stage Rewards
                </span>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold bg-amber-50 text-amber-900 px-3 py-1.5 rounded-xl border border-amber-200">
                    <Trophy className="w-4 h-4 text-amber-600" /> Badge: {selectedNode.category} Specialist
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                disabled={selectedNode.status === 'locked'}
                onClick={() => onSelectQuest && onSelectQuest(selectedNode)}
                className="w-full py-4 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-black rounded-2xl text-sm transition-all shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 group"
              >
                <Play className="w-5 h-5 fill-slate-950 group-hover:scale-110 transition-transform" />
                <span>{selectedNode.type === 'arcade' ? 'Launch Arcade Challenge' : 'Start Story Quest'}</span>
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}