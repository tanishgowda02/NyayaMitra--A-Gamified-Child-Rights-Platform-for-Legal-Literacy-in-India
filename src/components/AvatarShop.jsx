import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, ShoppingBag, ShieldCheck, Sparkles, Check, Lock, Award } from 'lucide-react';

const SHOP_ITEMS = [
  { id: 'frame_gold', name: 'Justice Gold Border', type: 'frame', price: 200, preview: 'ring-4 ring-amber-400 ring-offset-2' },
  { id: 'frame_cyber', name: 'Cyber Shield Glow', type: 'frame', price: 350, preview: 'ring-4 ring-purple-500 ring-offset-2 shadow-lg shadow-purple-500/50' },
  { id: 'title_defender', name: 'POCSO Defender', type: 'title', price: 150, tag: '🛡️ POCSO Defender' },
  { id: 'title_master', name: 'Cyber Law Master', type: 'title', price: 400, tag: '⚡ Cyber Law Master' },
  { id: 'badge_hero', name: 'Justice Sentinel Pin', type: 'badge', price: 250, icon: ShieldCheck },
];

export default function AvatarShop({ userXP, onSpendXP, equippedItems, onEquip, onClose }) {
  const [inventory, setInventory] = useState(['title_defender']); // Default unlocked

  const handleBuy = (item) => {
    if (userXP >= item.price && !inventory.includes(item.id)) {
      onSpendXP(item.price);
      setInventory([...inventory, item.id]);
      onEquip(item);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-3xl overflow-hidden text-white shadow-2xl"
      >
        {/* Header */}
        <div className="bg-slate-800/80 px-6 py-5 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/20 text-amber-400 rounded-2xl border border-amber-500/30">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black">XP Gear & Avatar Shop</h2>
              <p className="text-xs text-slate-400 font-medium">Unlock exclusive titles and frames with your hard-earned XP</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-950 px-4 py-2 rounded-2xl border border-amber-500/30 text-amber-400 font-black text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> {userXP} XP
            </div>
            <button onClick={onClose} className="p-2 rounded-full bg-slate-800 hover:bg-slate-700">
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Shop Grid */}
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto">
          {SHOP_ITEMS.map((item) => {
            const isOwned = inventory.includes(item.id);
            const isEquipped = equippedItems[item.type]?.id === item.id;
            const canAfford = userXP >= item.price;

            return (
              <div 
                key={item.id} 
                className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                  isEquipped ? 'bg-amber-500/10 border-amber-500' : 'bg-slate-800/50 border-slate-700/80'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[10px] uppercase font-black tracking-wider px-2.5 py-1 rounded-full bg-slate-700 text-slate-300">
                      {item.type}
                    </span>
                    {!isOwned && (
                      <span className="text-xs font-black text-amber-400 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" /> {item.price} XP
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-white mb-1">{item.name}</h3>

                  {/* Item Preview Badge */}
                  <div className="my-3 p-3 bg-slate-900/80 rounded-xl border border-slate-800 flex items-center justify-center">
                    {item.type === 'title' && (
                      <span className="text-xs font-black text-amber-300 bg-amber-950/60 px-3 py-1 rounded-lg border border-amber-700/50">
                        {item.tag}
                      </span>
                    )}
                    {item.type === 'frame' && (
                      <div className={`w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center ${item.preview}`}>
                        <Award className="w-5 h-5 text-amber-400" />
                      </div>
                    )}
                    {item.type === 'badge' && (
                      <item.icon className="w-8 h-8 text-emerald-400" />
                    )}
                  </div>
                </div>

                {/* Actions */}
                {isOwned ? (
                  <button
                    onClick={() => onEquip(item)}
                    className={`w-full py-2.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 ${
                      isEquipped ? 'bg-amber-500 text-slate-950' : 'bg-slate-700 hover:bg-slate-600 text-white'
                    }`}
                  >
                    {isEquipped ? <Check className="w-4 h-4" /> : null}
                    {isEquipped ? 'Equipped' : 'Equip Gear'}
                  </button>
                ) : (
                  <button
                    disabled={!canAfford}
                    onClick={() => handleBuy(item)}
                    className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-black rounded-xl text-xs transition-transform active:scale-95 flex items-center justify-center gap-1.5"
                  >
                    {canAfford ? 'Purchase with XP' : <Lock className="w-3.5 h-3.5" />}
                    {!canAfford && 'Need More XP'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}