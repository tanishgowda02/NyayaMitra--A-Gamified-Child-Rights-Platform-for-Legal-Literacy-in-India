import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuestsSection from './components/QuestsSection';
import AIBuddy from './components/AIBuddy';
import EmergencyHub from './components/EmergencyHub';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navbar />
      <Hero />
      <QuestsSection />
      <AIBuddy />
      <EmergencyHub />
    </div>
  );
}