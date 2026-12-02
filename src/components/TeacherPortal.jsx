// src/components/TeacherPortal.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Users,
  Award,
  Copy,
  Check,
  Plus,
  BarChart3,
  Printer,
  ShieldCheck,
  Sparkles,
  BookOpen,
  X,
  LogIn,
  RefreshCw
} from 'lucide-react';
import { loadUserData } from '../utils/storage';
import { apiRequest } from '../utils/api';

const DEMO_ROSTER = [
  { id: 'st-1', name: 'Aarav Sharma', xp: 1450, stars: 21, completedCount: 7, topStatute: 'RTE Act & POCSO' },
  { id: 'st-2', name: 'Diya Nair', xp: 1200, stars: 18, completedCount: 6, topStatute: 'Cyber & DPDP Act' },
  { id: 'st-3', name: 'Rohan Verma', xp: 850, stars: 12, completedCount: 4, topStatute: 'Personal Boundaries' },
];

const DEMO_MASTERY = [
  { topic: 'POCSO & Personal Boundaries (Stage 1)', pct: 92, color: 'bg-emerald-500', act: 'POCSO Act 2012' },
  { topic: 'Cyber Privacy & Phishing Defense (Stages 2–3)', pct: 84, color: 'bg-amber-500', act: 'IT Act & Cyber Safety' },
  { topic: 'RTE Act 2009 Admission & Equality (Stages 4–6)', pct: 76, color: 'bg-cyan-500', act: 'RTE Act 2009' },
  { topic: 'DPDP Act 2023 Data Protection (Stages 7–8)', pct: 61, color: 'bg-purple-500', act: 'DPDP Act 2023 (Section 9)' },
];

const STATUTORY_DOMAINS = [
  { topic: 'POCSO & Personal Boundaries (Stage 1)', stages: ['1'], color: 'bg-emerald-500', act: 'POCSO Act 2012' },
  { topic: 'Cyber Privacy & Phishing Defense (Stages 2–3)', stages: ['2', '3'], color: 'bg-amber-500', act: 'IT Act & Cyber Safety' },
  { topic: 'RTE Act 2009 Admission & Equality (Stages 4–6)', stages: ['4', '5', '6'], color: 'bg-cyan-500', act: 'RTE Act 2009' },
  { topic: 'DPDP Act 2023 Data Protection (Stages 7–8)', stages: ['7', '8'], color: 'bg-purple-500', act: 'DPDP Act 2023 (Section 9)' },
];

export default function TeacherPortal({ authSession, onOpenAuth }) {
  const isLoggedInTeacher = authSession?.role === 'teacher';

  const [students, setStudents] = useState([]);
  const [classCode, setClassCode] = useState('NYA-6A9');
  const [className, setClassName] = useState('Grade 6 - Section A (Demo Classroom)');
  const [schoolName, setSchoolName] = useState('NyayaMitra Demo Academy');
  const [teacherName, setTeacherName] = useState('Demo Educator');
  const [copiedCode, setCopiedCode] = useState(false);
  const [newStudentName, setNewStudentName] = useState('');
  const [certificateStudent, setCertificateStudent] = useState(null);
  const [loadingRoster, setLoadingRoster] = useState(false);

  const fetchLiveTeacherData = async () => {
    if (!isLoggedInTeacher) {
      const localStudent = loadUserData();
      const localStars = Object.values(localStudent.completedStages || {}).reduce((a, b) => a + b, 0);
      const localCompletedCount = Object.keys(localStudent.completedStages || {}).length;
      setStudents([
        {
          id: 'st-live',
          name: 'Rahul (Local Demo Student)',
          xp: localStudent.userXP || 320,
          stars: localStars,
          completedCount: localCompletedCount,
          topStatute: 'Local Session Progress',
          isLive: true
        },
        ...DEMO_ROSTER
      ]);
      return;
    }

    setLoadingRoster(true);
    try {
      const data = await apiRequest('/teacher/dashboard', 'GET');
      setClassCode(data.teacher.classCode);
      setClassName(data.teacher.className);
      setSchoolName(data.teacher.schoolName);
      setTeacherName(data.teacher.name);
      setStudents(data.students);
    } catch (err) {
      console.error('Failed to load teacher dashboard:', err.message);
    } finally {
      setLoadingRoster(false);
    }
  };

  useEffect(() => {
    fetchLiveTeacherData();
  }, [authSession]);

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(classCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleAddDemoStudent = (e) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    setStudents((prev) => [
      ...prev,
      {
        id: `st-${Date.now()}`,
        name: newStudentName.trim(),
        xp: 320,
        stars: 3,
        completedCount: 1,
        topStatute: 'Stage 1 Completed'
      }
    ]);
    setNewStudentName('');
  };

  const totalClassXP = students.reduce((sum, s) => sum + s.xp, 0);
  const avgCompletion = students.length > 0
    ? Math.round((students.reduce((sum, s) => sum + s.completedCount, 0) / (students.length * 8)) * 100)
    : 0;

  const topicMastery = !isLoggedInTeacher
    ? DEMO_MASTERY
    : STATUTORY_DOMAINS.map((domain) => {
        if (students.length === 0) return { ...domain, pct: 0 };
        const totalPossible = students.length * domain.stages.length;
        const totalCompleted = students.reduce((acc, st) => {
          const done = st.completedStages || [];
          return acc + domain.stages.filter((s) => done.includes(s)).length;
        }, 0);
        return { ...domain, pct: Math.round((totalCompleted / totalPossible) * 100) };
      });

  const lowestDomain = [...topicMastery].sort((a, b) => a.pct - b.pct)[0];

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">

      {/* Prompt Banner if viewing in Demo Mode */}
      {!isLoggedInTeacher && (
        <div className="bg-amber-500/15 border-2 border-amber-500/40 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="text-xs text-slate-800">
            <span className="font-black text-amber-800 uppercase block">Previewing Demo Classroom</span>
            Log in or register as a Teacher to generate your own unique <strong>Classroom Join Code</strong> and view live student progress from MongoDB.
          </div>
          <button
            onClick={onOpenAuth}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-amber-400 font-black rounded-xl text-xs flex items-center gap-1.5 shrink-0"
          >
            <LogIn className="w-4 h-4" /> Teacher Login / Sign Up
          </button>
        </div>
      )}
      
      {/* Top Educator Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 text-white flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
            <GraduationCap className="w-9 h-9" />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              {schoolName} • Educator: {teacherName}
            </span>
            <h1 className="text-2xl md:text-3xl font-black mt-1.5">{className}</h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Share your Join Code with students when they create their Hero account so their XP syncs here automatically.
            </p>
          </div>
        </div>

        {/* Classroom Join Code Box */}
        <div className="bg-slate-950 border-2 border-amber-500/40 rounded-2xl p-4 flex items-center gap-4 shrink-0">
          <div>
            <div className="text-[10px] font-black uppercase text-slate-400">Student Join Code</div>
            <div className="text-2xl font-black tracking-widest text-amber-400">{classCode}</div>
          </div>
          <div className="flex flex-col gap-1.5">
            <button
              onClick={handleCopyCode}
              className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-xl text-xs flex items-center gap-1.5 transition"
            >
              {copiedCode ? <><Check className="w-3.5 h-3.5" /> Copied</> : <><Copy className="w-3.5 h-3.5" /> Copy</>}
            </button>
            {isLoggedInTeacher && (
              <button
                onClick={fetchLiveTeacherData}
                className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl text-[10px] flex items-center justify-center gap-1 transition"
              >
                <RefreshCw className={`w-3 h-3 ${loadingRoster ? 'animate-spin' : ''}`} /> Refresh
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 3 KPI Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white flex items-center justify-between shadow-lg">
          <div>
            <div className="text-xs font-black uppercase text-slate-400">Enrolled Students</div>
            <div className="text-3xl font-black text-white mt-1">{students.length}</div>
            <div className="text-xs text-emerald-400 font-bold mt-1">
              {isLoggedInTeacher ? 'Synced with MongoDB' : 'Demo Roster'}
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white flex items-center justify-between shadow-lg">
          <div>
            <div className="text-xs font-black uppercase text-slate-400">Avg. Curriculum Progress</div>
            <div className="text-3xl font-black text-amber-400 mt-1">{avgCompletion}%</div>
            <div className="text-xs text-slate-400 font-medium mt-1">Across 8 Statutory Stages</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <BarChart3 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white flex items-center justify-between shadow-lg">
          <div>
            <div className="text-xs font-black uppercase text-slate-400">Total Class XP</div>
            <div className="text-3xl font-black text-emerald-400 mt-1">{totalClassXP.toLocaleString()}</div>
            <div className="text-xs text-slate-400 font-medium mt-1">Gamified Engagement Score</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Content Split: Student Roster + Statutory Mastery */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white space-y-5 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-black">Student Progress Roster</h2>
              <p className="text-xs text-slate-400">
                {isLoggedInTeacher
                  ? `Showing students enrolled with Join Code ${classCode}`
                  : 'Live XP, stars earned, and printable legal literacy certificates.'}
              </p>
            </div>

            {!isLoggedInTeacher && (
              <form onSubmit={handleAddDemoStudent} className="flex gap-2">
                <input
                  type="text"
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  placeholder="Add demo student..."
                  className="bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-xl text-xs flex items-center gap-1 transition"
                >
                  <Plus className="w-4 h-4" /> Enroll
                </button>
              </form>
            )}
          </div>

          {students.length === 0 ? (
            <div className="bg-slate-950 border border-dashed border-slate-800 rounded-2xl p-8 text-center space-y-2">
              <div className="text-sm font-black text-amber-400">No students enrolled in {classCode} yet!</div>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Have your students open <strong>Login / Join → Student Hero → Sign Up</strong> and enter class code <strong className="text-white">{classCode}</strong>. They will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-[11px] font-black uppercase text-slate-400">
                    <th className="py-3 px-2">Student</th>
                    <th className="py-3 px-2">Stages</th>
                    <th className="py-3 px-2">XP Earned</th>
                    <th className="py-3 px-2 text-right">Certificate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-xs">
                  {students.map((student) => (
                    <tr key={student.id} className="hover:bg-slate-800/40 transition">
                      <td className="py-3.5 px-2">
                        <div className="font-black text-white flex items-center gap-2">
                          {student.name}
                          {student.isLive && (
                            <span className="text-[9px] font-black uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full">
                              Local Session
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-400">{student.topStatute}</div>
                      </td>
                      <td className="py-3.5 px-2 font-bold text-slate-200">
                        {student.completedCount} / 8 <span className="text-amber-400 ml-1">({student.stars}★)</span>
                      </td>
                      <td className="py-3.5 px-2 font-black text-amber-400">
                        {student.xp} XP
                      </td>
                      <td className="py-3.5 px-2 text-right">
                        <button
                          onClick={() => setCertificateStudent(student)}
                          className="px-3 py-1.5 bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-amber-300 border border-amber-500/30 rounded-xl font-black text-[11px] inline-flex items-center gap-1.5 transition"
                        >
                          <Award className="w-3.5 h-3.5" /> Issue Award
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Right Col: Statutory Domain Mastery */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white space-y-5 shadow-xl">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="text-lg font-black flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-400" /> Statutory Mastery
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">Class comprehension across Indian child protection laws.</p>
          </div>

          <div className="space-y-4">
            {topicMastery.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-200">{item.topic}</span>
                  <span className="text-amber-400">{item.pct}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 text-xs text-amber-200 space-y-1">
            <div className="font-black text-amber-400">💡 Classroom Recommendation</div>
            <p className="leading-relaxed text-slate-300">
              {students.length === 0
                ? 'Share your Join Code with students to start tracking live statutory comprehension.'
                : <>Focus next on <strong>{lowestDomain.act}</strong> ({lowestDomain.pct}% class mastery) before assigning Boss Challenges.</>}
            </p>
          </div>
        </div>
      </div>

      {/* Printable Nyaya Champion Certificate Modal */}
      {certificateStudent && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#fdfbf7] border-8 border-double border-amber-500 rounded-3xl max-w-2xl w-full p-8 text-slate-900 shadow-2xl relative text-center space-y-5"
          >
            <button
              onClick={() => setCertificateStudent(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 print:hidden"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 bg-amber-500 text-slate-950 rounded-2xl flex items-center justify-center mx-auto shadow-md">
              <ShieldCheck className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <div className="text-xs font-black uppercase tracking-[0.25em] text-amber-700">
                {schoolName} • NyayaMitra Initiative
              </div>
              <h2 className="text-3xl font-black text-slate-900">Certificate of Achievement</h2>
            </div>

            <p className="text-sm text-slate-600">This certifies that</p>
            <div className="text-3xl font-black text-amber-700 border-b-2 border-amber-300 inline-block px-8 pb-1">
              {certificateStudent.name}
            </div>

            <p className="text-xs md:text-sm text-slate-700 max-w-lg mx-auto leading-relaxed">
              has demonstrated exemplary understanding of Indian Child Protection Statutes—including the{' '}
              <strong>RTE Act 2009</strong>, <strong>POCSO Act 2012</strong>, and <strong>DPDP Act 2023</strong>—earning{' '}
              <strong>{certificateStudent.xp} XP</strong> and <strong>{certificateStudent.stars} Justice Stars</strong>.
            </p>

            <div className="pt-4 flex justify-between items-center text-xs text-slate-500 border-t border-amber-200">
              <span>Class Code: <strong>{classCode}</strong></span>
              <span>Issued: <strong>{new Date().toLocaleDateString('en-IN')}</strong></span>
            </div>

            <button
              onClick={() => window.print()}
              className="mt-4 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-amber-400 font-black rounded-2xl text-xs inline-flex items-center gap-2 shadow-lg print:hidden"
            >
              <Printer className="w-4 h-4" /> Print / Save as PDF
            </button>
          </motion.div>
        </div>
      )}

    </div>
  );
}