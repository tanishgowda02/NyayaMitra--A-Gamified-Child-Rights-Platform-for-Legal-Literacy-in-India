// server/models.js
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  picturePinHash: { type: String, required: true },
  userXP: { type: Number, default: 320 },
  completedStages: { type: Map, of: Number, default: { '1': 3 } },
  equippedItems: { type: Object, default: {} },
  classCode: { type: String, default: null, uppercase: true, trim: true }
}, { timestamps: true });

const teacherSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  schoolName: { type: String, default: 'NyayaMitra Partner School' },
  classCode: { type: String, required: true, unique: true },
  className: { type: String, default: 'Grade 6 - Legal Literacy' }
}, { timestamps: true });

const Student = mongoose.model('Student', studentSchema);
const Teacher = mongoose.model('Teacher', teacherSchema);

module.exports = { Student, Teacher };