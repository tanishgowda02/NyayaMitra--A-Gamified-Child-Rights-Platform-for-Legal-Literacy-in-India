// src/components/QuestsSection.jsx
import React, { useState, useEffect } from 'react';
import LevelMap from './LevelMap';
import StoryQuestModal from './StoryQuestModal';
import RightsRunnerModal from './RightsRunnerModal';
import TopDownRPGModal from './TopDownRPGModal';
import AvatarShop from './AvatarShop';
import { ShoppingBag } from 'lucide-react';
import { loadUserData, saveUserData } from '../utils/storage';
import { QUESTS_DATA } from '../data/questsData';

export default function QuestsSection() {
  const [userData, setUserData] = useState(() => loadUserData());
  const [activeQuest, setActiveQuest] = useState(null);
  const [isShopOpen, setIsShopOpen] = useState(false);

  // Sync to localStorage whenever userData updates
  useEffect(() => {
    saveUserData(userData);
  }, [userData]);

  const handleQuestComplete = (questId, earnedXP, stars = 3) => {
    setUserData((prev) => ({
      ...prev,
      userXP: prev.userXP + earnedXP,
      completedStages: {
        ...prev.completedStages,
        [questId]: Math.max(prev.completedStages[questId] || 0, stars),
      },
    }));
  };

  const handleSpendXP = (amount) => {
    setUserData((prev) => ({
      ...prev,
      userXP: Math.max(0, prev.userXP - amount),
    }));
  };

  const handleEquip = (item) => {
    setUserData((prev) => ({
      ...prev,
      equippedItems: {
        ...(prev.equippedItems || {}),
        [item.type]: item,
      },
    }));
  };

  // Maps stage IDs to full scenario dataset from questsData.js
  const handleSelectQuest = (stage) => {
    const fullQuest = QUESTS_DATA[stage.id] || stage;
    setActiveQuest(fullQuest);
  };

  return (
    <div className="relative">
      {/* Floating Shop Button */}
      <div className="max-w-6xl mx-auto px-4 flex justify-end mb-4">
        <button
          onClick={() => setIsShopOpen(true)}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-amber-400 border border-amber-500/30 font-black text-xs px-4 py-2.5 rounded-2xl shadow-lg transition-transform active:scale-95"
        >
          <ShoppingBag className="w-4 h-4" /> Open XP Gear Shop
        </button>
      </div>

      {/* Level Overworld Map with Live Equipped Avatar Gear */}
      <LevelMap 
        onSelectQuest={handleSelectQuest} 
        userXP={userData.userXP}
        completedStages={userData.completedStages}
        equippedItems={userData.equippedItems || {}}
      />

      {/* 1. 2D Top-Down Walking RPG Modal (Zone 2: Stages 4 & 5) */}
      {activeQuest && activeQuest.type !== 'arcade' && (activeQuest.id === 4 || activeQuest.id === 5) && (
        <TopDownRPGModal 
          quest={activeQuest} 
          onClose={() => setActiveQuest(null)} 
          onAddXP={(xp) => handleQuestComplete(activeQuest.id, xp, 3)}
        />
      )}

      {/* 2. Standard Story Quest Modal (Zone 1 & Zone 3 Story Stages) */}
      {activeQuest && activeQuest.type !== 'arcade' && activeQuest.id !== 4 && activeQuest.id !== 5 && (
        <StoryQuestModal 
          quest={activeQuest} 
          onClose={() => setActiveQuest(null)} 
          onAddXP={(xp) => handleQuestComplete(activeQuest.id, xp, 3)}
        />
      )}

      {/* 3. 3D Rights Runner Arcade Modal (Boss Stages: 3, 6, 8) */}
      {activeQuest && activeQuest.type === 'arcade' && (
        <RightsRunnerModal 
          quest={activeQuest} 
          onClose={() => setActiveQuest(null)} 
          onAddXP={(xp) => handleQuestComplete(activeQuest.id, xp, 3)}
        />
      )}

      {/* XP Gear Shop Modal */}
      {isShopOpen && (
        <AvatarShop 
          userXP={userData.userXP}
          onSpendXP={handleSpendXP}
          equippedItems={userData.equippedItems || {}}
          onEquip={handleEquip}
          onClose={() => setIsShopOpen(false)}
        />
      )}
    </div>
  );
}