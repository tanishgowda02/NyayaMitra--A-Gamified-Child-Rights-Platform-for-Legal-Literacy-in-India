// src/App.jsx
import React, { useState } from 'react';
import { GameProvider } from './context/GameContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuestsSection from './components/QuestsSection';
import AIBuddy from './components/AIBuddy';
import EmergencyHub from './components/EmergencyHub';
import TeacherPortal from './components/TeacherPortal';
import AuthModal from './components/AuthModal';
import { getAuthSession, clearAuthSession } from './utils/api';
import { saveUserData } from './utils/storage';

export default function App() {
  const [activeTab, setActiveTab] = useState('quests');
  const [authSession, setAuthSession] = useState(() => getAuthSession());
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleAuthSuccess = (sessionData) => {
    setAuthSession(sessionData);

    if (sessionData.role === 'student') {
      // Hydrate local game state with student's MongoDB progress
      saveUserData({
        userXP: sessionData.user.userXP ?? 320,
        completedStages: sessionData.user.completedStages ?? { 1: 3 },
        equippedItems: sessionData.user.equippedItems ?? {}
      });
      window.location.reload(); // Refresh GameContext with DB progress
    } else if (sessionData.role === 'teacher') {
      setActiveTab('teacher');
    }
  };

  const handleLogout = () => {
    clearAuthSession();
    setAuthSession(null);
    setActiveTab('quests');
  };

  return (
    <GameProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          authSession={authSession}
          onOpenAuth={() => setIsAuthModalOpen(true)}
          onLogout={handleLogout}
        />
        
        <main className="py-6">
          {activeTab === 'quests' && (
            <>
              <Hero onNavigate={setActiveTab} />
              <div id="overworld-map">
                <QuestsSection />
              </div>
            </>
          )}

          {activeTab === 'ai-buddy' && <AIBuddy />}
          {activeTab === 'emergency' && <EmergencyHub />}
          {activeTab === 'teacher' && (
            <TeacherPortal
              authSession={authSession}
              onOpenAuth={() => setIsAuthModalOpen(true)}
            />
          )}
        </main>

        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          onAuthSuccess={handleAuthSuccess}
        />
      </div>
    </GameProvider>
  );
}