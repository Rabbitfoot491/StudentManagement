import { connectDatabase, disconnectDatabase } from '../db.js';
import { Student } from '../models/Student.js';
import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';
import { Attendance } from '../models/Attendance.js';
import { students, courses } from './fixtures.js';
await connectDatabase();
try {
  for (const student of students) await Student.updateOne({ rollNumber: student.rollNumber }, { $setOnInsert: student }, { upsert: true });
  for (const course of courses) await Course.updateOne({ code: course.code }, { $setOnInsert: course }, { upsert: true });
  for (const [roll, code, score] of [['CS001', 'CS201', 88], ['CS002', 'CS201', 76], ['EC001', 'EC101', 92], ['MA001', 'MA301', null]]) {
    const student = await Student.findOne({ rollNumber: roll });
    const course = await Course.findOne({ code });
    const enrollment = await Enrollment.findOneAndUpdate({ student: student._id, course: course._id, semester: 2 }, { $setOnInsert: { score } }, { upsert: true, new: true });
    for (const [date, status] of [['2026-09-01', 'Present'], ['2026-09-02', roll === 'CS002' ? 'Absent' : 'Present']]) {
      await Attendance.updateOne({ enrollment: enrollment._id, date }, { $setOnInsert: { status } }, { upsert: true });
    }
  }
  console.log('Sample records are ready.');
} finally { await disconnectDatabase(); }
