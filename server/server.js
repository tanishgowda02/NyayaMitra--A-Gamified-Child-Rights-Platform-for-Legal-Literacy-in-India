// server/server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Student, Teacher } = require('./models');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'nyayamitra_secret_key_2026';
const MONGO_URI = process.env.MONGO_URI;

// Connect to MongoDB Atlas
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB Atlas!'))
  .catch((err) => console.error('⚠️ MongoDB Connection Error:', err.message));

// Helper: Generate 6-char Class Code (e.g., NYA-7X2)
const generateClassCode = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 3; i++) suffix += chars[Math.floor(Math.random() * chars.length)];
  return `NYA-${suffix}`;
};

// Middleware to verify login token
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Access denied. Please log in.' });
  }
  try {
    req.user = jwt.verify(authHeader.split(' ')[1], JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Session expired. Please log in again.' });
  }
};

// ================= CHILD AUTH ROUTES =================

app.post('/api/auth/child/register', async (req, res) => {
  try {
    const { username, picturePin, classCode } = req.body;
    if (!username || !picturePin) {
      return res.status(400).json({ error: 'Hero Name and 4-Picture PIN are required.' });
    }

    const existing = await Student.findOne({ username: username.trim() });
    if (existing) {
      return res.status(400).json({ error: 'That Hero Name is already taken. Try another!' });
    }

    const picturePinHash = await bcrypt.hash(picturePin, 10);
    const student = await Student.create({
      username: username.trim(),
      picturePinHash,
      classCode: classCode ? classCode.trim().toUpperCase() : null
    });

    const token = jwt.sign({ id: student._id, role: 'student' }, JWT_SECRET, { expiresIn: '30d' });
    res.status(201).json({
      token,
      role: 'student',
      user: {
        id: student._id,
        username: student.username,
        userXP: student.userXP,
        completedStages: Object.fromEntries(student.completedStages),
        equippedItems: student.equippedItems,
        classCode: student.classCode
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/auth/child/login', async (req, res) => {
  try {
    const { username, picturePin } = req.body;
    const student = await Student.findOne({ username: username?.trim() });
    if (!student) return res.status(404).json({ error: 'Student Hero Name not found.' });

    const isMatch = await bcrypt.compare(picturePin, student.picturePinHash);
    if (!isMatch) return res.status(401).json({ error: 'Wrong Picture PIN! Try again.' });

    const token = jwt.sign({ id: student._id, role: 'student' }, JWT_SECRET, { expiresIn: '30d' });
    res.json({
      token,
      role: 'student',
      user: {
        id: student._id,
        username: student.username,
        userXP: student.userXP,
        completedStages: Object.fromEntries(student.completedStages),
        equippedItems: student.equippedItems,
        classCode: student.classCode
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= STUDENT PROGRESS SYNC =================

app.put('/api/student/progress', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== 'student') return res.status(403).json({ error: 'Students only.' });
    const { userXP, completedStages, equippedItems, classCode } = req.body;

    const student = await Student.findById(req.user.id);
    if (!student) return res.status(404).json({ error: 'Student not found.' });

    if (typeof userXP === 'number') student.userXP = userXP;
    if (completedStages) student.completedStages = completedStages;
    if (equippedItems) student.equippedItems = equippedItems;
    if (classCode !== undefined) student.classCode = classCode ? classCode.toUpperCase() : null;

    await student.save();
    res.json({
      userXP: student.userXP,
      completedStages: Object.fromEntries(student.completedStages),
      equippedItems: student.equippedItems,
      classCode: student.classCode
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= TEACHER AUTH & PORTAL ROUTES =================

app.post('/api/auth/teacher/register', async (req, res) => {
  try {
    const { name, email, password, schoolName, className } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required.' });
    }

    const existing = await Teacher.findOne({ email: email.toLowerCase().trim() });
    if (existing) return res.status(400).json({ error: 'Email already registered.' });

    const passwordHash = await bcrypt.hash(password, 10);
    const classCode = generateClassCode();

    const teacher = await Teacher.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      passwordHash,
      schoolName: schoolName || 'NyayaMitra Partner School',
      className: className || 'Grade 6 - Legal Literacy',
      classCode
    });

    const token = jwt.sign({ id: teacher._id, role: 'teacher' }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({
      token,
      role: 'teacher',
      user: {
        id: teacher._id,
        name: teacher.name,
        email: teacher.email,
        schoolName: teacher.schoolName,
        className: teacher.className,
        classCode: teacher.classCode
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/auth/teacher/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const teacher = await Teacher.findOne({ email: email?.toLowerCase().trim() });
    if (!teacher) return res.status(404).json({ error: 'Teacher account not found.' });

    const isMatch = await bcrypt.compare(password, teacher.passwordHash);
    if (!isMatch) return res.status(401).json({ error: 'Invalid password.' });

    const token = jwt.sign({ id: teacher._id, role: 'teacher' }, JWT_SECRET, { expiresIn: '7d' });
    res.json({
      token,
      role: 'teacher',
      user: {
        id: teacher._id,
        name: teacher.name,
        email: teacher.email,
        schoolName: teacher.schoolName,
        className: teacher.className,
        classCode: teacher.classCode
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/teacher/dashboard', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== 'teacher') return res.status(403).json({ error: 'Teachers only.' });

    const teacher = await Teacher.findById(req.user.id);
    if (!teacher) return res.status(404).json({ error: 'Teacher not found.' });

    const enrolledStudents = await Student.find({ classCode: teacher.classCode }).select('-picturePinHash');

    const formattedRoster = enrolledStudents.map((st) => {
      const stagesObj = Object.fromEntries(st.completedStages || new Map());
      const stars = Object.values(stagesObj).reduce((a, b) => a + b, 0);
      const completedCount = Object.keys(stagesObj).length;
      return {
        id: st._id,
        name: st.username,
        xp: st.userXP,
        stars,
        completedCount,
        completedStages: Object.keys(stagesObj),
        topStatute: completedCount >= 4 ? 'RTE & Cyber Defense' : 'POCSO & Safety Basics'
      };
    });

    res.json({
      teacher: {
        name: teacher.name,
        schoolName: teacher.schoolName,
        className: teacher.className,
        classCode: teacher.classCode
      },
      students: formattedRoster
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`🚀 NyayaMitra Backend running on http://localhost:${PORT}`));