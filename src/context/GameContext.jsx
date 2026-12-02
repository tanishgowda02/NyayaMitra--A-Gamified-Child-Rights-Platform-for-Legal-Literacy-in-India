// src/context/GameContext.jsx
import React, { createContext, useContext, useState } from 'react';
import { ZONES_DATA } from '../data/levelsData';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  // Player State
  const [safetyHP, setSafetyHP] = useState(100);
  const [userXP, setUserXP] = useState(0);
  const [language, setLanguage] = useState('en-US'); // 'en-US' or 'hi-IN'
  const [isMuted, setIsMuted] = useState(false);
  
  // Levels & Zones State
  const [zones, setZones] = useState(ZONES_DATA);
  const [activeLevel, setActiveLevel] = useState(null); // Currently open level object

  // Function to update Safety HP safely between 0 and 100
  const updateHP = (delta) => {
    setSafetyHP((prev) => {
      const newHP = prev + delta;
      if (newHP > 100) return 100;
      if (newHP < 0) return 0;
      return newHP;
    });
  };

  // Function to award XP
  const addXP = (amount) => {
    setUserXP((prev) => prev + amount);
  };

  // Function to unlock the next level after completing one
  const completeLevel = (zoneId, levelId, earnedXp) => {
    addXP(earnedXp);

    setZones((prevZones) => {
      return prevZones.map((zone) => {
        if (zone.id !== zoneId) return zone;

        const updatedLevels = zone.levels.map((lvl, index, arr) => {
          if (lvl.id === levelId) {
            return { ...lvl, completed: true };
          }
          // If this level is immediately after the completed one, unlock it
          if (index > 0 && arr[index - 1].id === levelId) {
            return { ...lvl, unlocked: true };
          }
          return lvl;
        });

        return { ...zone, levels: updatedLevels };
      });
    });
  };

  return (
    <GameContext.Provider
      value={{
        safetyHP,
        updateHP,
        userXP,
        addXP,
        language,
        setLanguage,
        isMuted,
        setIsMuted,
        zones,
        activeLevel,
        setActiveLevel,
        completeLevel,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);