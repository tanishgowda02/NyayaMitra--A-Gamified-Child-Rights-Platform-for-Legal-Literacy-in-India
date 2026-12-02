// src/utils/storage.js
import { syncStudentProgressToDB } from './api';

const STORAGE_KEY = 'nyayamitra_user_data';

const DEFAULT_DATA = {
  userXP: 320,
  completedStages: { 1: 3 }, // Stage 1 cleared with 3 stars by default
  inventory: ['title_defender'],
  equippedItems: {
    title: { id: 'title_defender', tag: '🛡️ POCSO Defender' },
  },
};

// Load saved state or fall back to defaults
export const loadUserData = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_DATA;
  } catch (e) {
    console.error('Failed to load storage:', e);
    return DEFAULT_DATA;
  }
};

// Save state to localStorage & sync to MongoDB if logged in as a student
export const saveUserData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    syncStudentProgressToDB(data);
  } catch (e) {
    console.error('Failed to save storage:', e);
  }
};