import { Student } from '../models/Student.js';
import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';
import { Attendance } from '../models/Attendance.js';
import { averageScore } from '../domain/grades.js';
import { attendanceRate } from '../domain/attendance.js';
export async function getSummary() {
  const [students, activeStudents, courses, enrollments, scores, attendance, recent] = await Promise.all([
    Student.countDocuments(), Student.countDocuments({ status: 'Active' }), Course.countDocuments(),
    Enrollment.countDocuments(), Enrollment.find({ score: { $ne: null } }).select('score').lean(),
    Attendance.find().select('status').lean(), Student.find().sort({ createdAt: -1 }).limit(5).lean()
  ]);
  return { students, activeStudents, courses, enrollments, averageScore: averageScore(scores),
    attendanceRate: attendanceRate(attendance), recent };
}
