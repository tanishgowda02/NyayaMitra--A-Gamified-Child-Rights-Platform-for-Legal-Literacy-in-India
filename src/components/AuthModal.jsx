// src/components/AuthModal.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, ShieldCheck, GraduationCap, Sparkles, Delete, CheckCircle2 } from 'lucide-react';
import { apiRequest, saveAuthSession } from '../utils/api';

const PICTURE_ICONS = [
  { id: 'lion', emoji: '🦁', label: 'Lion' },
  { id: 'rocket', emoji: '🚀', label: 'Rocket' },
  { id: 'palette', emoji: '🎨', label: 'Art' },
  { id: 'ball', emoji: '⚽', label: 'Sports' },
  { id: 'owl', emoji: '🦉', label: 'Owl' },
  { id: 'shield', emoji: '🛡️', label: 'Shield' },
  { id: 'book', emoji: '📚', label: 'Book' },
  { id: 'star', emoji: '🌟', label: 'Star' },
];

export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [role, setRole] = useState('student'); // 'student' | 'teacher'
  const [mode, setMode] = useState('login');   // 'login' | 'register'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Student fields
  const [username, setUsername] = useState('');
  const [selectedPins, setSelectedPins] = useState([]);
  const [classCode, setClassCode] = useState('');

  // Teacher fields
  const [teacherName, setTeacherName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [className, setClassName] = useState('Grade 6 - Section A');

  if (!isOpen) return null;

  const handlePinTap = (iconId) => {
    setError('');
    if (selectedPins.length < 4) {
      setSelectedPins([...selectedPins, iconId]);
    }
  };

  const handlePinBackspace = () => {
    setSelectedPins(selectedPins.slice(0, -1));
  };

  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim()) return setError('Please enter your Hero Name.');
    if (selectedPins.length !== 4) return setError('Please tap 4 pictures for your secret PIN.');

    setLoading(true);
    setError('');
    try {
      const picturePin = selectedPins.join('-');
      const endpoint = mode === 'login' ? '/auth/child/login' : '/auth/child/register';
      const payload = mode === 'login'
        ? { username, picturePin }
        : { username, picturePin, classCode };

      const data = await apiRequest(endpoint, 'POST', payload);
      saveAuthSession(data);
      onAuthSuccess(data);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleTeacherSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return setError('Email and password are required.');
    if (mode === 'register' && !teacherName.trim()) return setError('Please enter your full name.');

    setLoading(true);
    setError('');
    try {
      const endpoint = mode === 'login' ? '/auth/teacher/login' : '/auth/teacher/register';
      const payload = mode === 'login'
        ? { email, password }
        : { name: teacherName, email, password, schoolName, className };

      const data = await apiRequest(endpoint, 'POST', payload);
      saveAuthSession(data);
      onAuthSuccess(data);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-slate-900 border-2 border-slate-800 rounded-3xl max-w-lg w-full p-6 md:p-8 text-white shadow-2xl relative space-y-5"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Role Switcher */}
        <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 mt-2">
          <button
            type="button"
            onClick={() => { setRole('student'); setError(''); }}
            className={`py-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-2 transition ${
              role === 'student' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4" /> Student Hero
          </button>
          <button
            type="button"
            onClick={() => { setRole('teacher'); setError(''); }}
            className={`py-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-2 transition ${
              role === 'teacher' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            <GraduationCap className="w-4 h-4" /> Teacher / Educator
          </button>
        </div>

        {/* Mode Toggle (Login vs New Account) */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-xl font-black">
            {role === 'student'
              ? (mode === 'login' ? 'Student Hero Login' : 'Create Student Hero')
              : (mode === 'login' ? 'Educator Portal Login' : 'Register New Classroom')}
          </h2>
          <button
            type="button"
            onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}
            className="text-xs font-bold text-amber-400 hover:underline"
          >
            {mode === 'login' ? 'New here? Sign Up' : 'Already have an account? Login'}
          </button>
        </div>

        {error && (
          <div className="bg-rose-950/70 border border-rose-500/50 text-rose-200 text-xs font-bold px-4 py-3 rounded-xl">
            {error}
          </div>
        )}

        {/* STUDENT FORM */}
        {role === 'student' ? (
          <form onSubmit={handleStudentSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-black uppercase text-slate-400 mb-1.5">
                Hero Username (No real email needed!)
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g., SuperRahul"
                className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none"
              />
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-xs font-black uppercase text-slate-400 mb-1.5">
                  Teacher's Class Code (Optional)
                </label>
                <input
                  type="text"
                  value={classCode}
                  onChange={(e) => setClassCode(e.target.value.toUpperCase())}
                  placeholder="e.g., NYA-6A9"
                  className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-xl px-4 py-2.5 text-sm text-amber-400 font-bold uppercase focus:outline-none"
                />
              </div>
            )}

            {/* 4-Picture PIN Display */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-black uppercase text-slate-400">
                  Tap 4 Secret Pictures ({selectedPins.length}/4)
                </label>
                {selectedPins.length > 0 && (
                  <button
                    type="button"
                    onClick={handlePinBackspace}
                    className="text-xs font-bold text-rose-400 flex items-center gap-1 hover:underline"
                  >
                    <Delete className="w-3.5 h-3.5" /> Undo
                  </button>
                )}
              </div>

              <div className="grid grid-cols-4 gap-2 mb-3">
                {[0, 1, 2, 3].map((slot) => {
                  const iconObj = PICTURE_ICONS.find((i) => i.id === selectedPins[slot]);
                  return (
                    <div
                      key={slot}
                      className="h-12 rounded-xl bg-slate-950 border-2 border-dashed border-slate-700 flex items-center justify-center text-2xl"
                    >
                      {iconObj ? iconObj.emoji : '•'}
                    </div>
                  );
                })}
              </div>

              {/* 8-Icon Keypad */}
              <div className="grid grid-cols-4 gap-2">
                {PICTURE_ICONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handlePinTap(item.id)}
                    className="py-2.5 bg-slate-800 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-400 rounded-xl flex flex-col items-center gap-0.5 transition active:scale-95"
                  >
                    <span className="text-2xl">{item.emoji}</span>
                    <span className="text-[10px] font-bold text-slate-300">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-black rounded-2xl text-sm flex items-center justify-center gap-2 transition"
            >
              <ShieldCheck className="w-4 h-4" />
              {loading ? 'Connecting...' : (mode === 'login' ? 'Enter NyayaMitra' : 'Create Hero & Start')}
            </button>
          </form>
        ) : (
          /* TEACHER FORM */
          <form onSubmit={handleTeacherSubmit} className="space-y-3.5">
            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-1">Teacher Name</label>
                  <input
                    type="text"
                    value={teacherName}
                    onChange={(e) => setTeacherName(e.target.value)}
                    placeholder="e.g., Priya Sharma"
                    className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-black uppercase text-slate-400 mb-1">School Name</label>
                    <input
                      type="text"
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      placeholder="National Public School"
                      className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase text-slate-400 mb-1">Class & Section</label>
                    <input
                      type="text"
                      value={className}
                      onChange={(e) => setClassName(e.target.value)}
                      placeholder="Grade 6 - Sec A"
                      className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-black uppercase text-slate-400 mb-1">Educator Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="teacher@school.edu.in"
                className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-slate-400 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-black rounded-2xl text-sm flex items-center justify-center gap-2 transition mt-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              {loading ? 'Authenticating...' : (mode === 'login' ? 'Access Teacher Dashboard' : 'Create Classroom & Generate Code')}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}