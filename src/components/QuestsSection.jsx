import React, { useState } from 'react';
import LevelMap from './LevelMap';
import StoryQuestModal from './StoryQuestModal';
import ArcadeQuestModal from './ArcadeQuestModal';
import AvatarShop from './AvatarShop';
import { ShoppingBag } from 'lucide-react';

export default function QuestsSection() {
  const [activeQuest, setActiveQuest] = useState(null);
  const [userXP, setUserXP] = useState(320);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [equippedItems, setEquippedItems] = useState({});

  const handleAddXP = (amount) => setUserXP((prev) => prev + amount);
  const handleSpendXP = (amount) => setUserXP((prev) => Math.max(0, prev - amount));

  const handleEquip = (item) => {
    setEquippedItems((prev) => ({ ...prev, [item.type]: item }));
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

      <LevelMap 
        onSelectQuest={(quest) => setActiveQuest(quest)} 
        userXP={userXP}
      />

      {activeQuest && activeQuest.type !== 'arcade' && (
        <StoryQuestModal 
          quest={activeQuest} 
          onClose={() => setActiveQuest(null)} 
          onAddXP={handleAddXP}
        />
      )}

      {activeQuest && activeQuest.type === 'arcade' && (
        <ArcadeQuestModal 
          quest={activeQuest} 
          onClose={() => setActiveQuest(null)} 
          onAddXP={handleAddXP}
        />
      )}

      {isShopOpen && (
        <AvatarShop 
          userXP={userXP}
          onSpendXP={handleSpendXP}
          equippedItems={equippedItems}
          onEquip={handleEquip}
          onClose={() => setIsShopOpen(false)}
        />
      )}
    </div>
  );
}