import { Student } from './models/Student.js';
import { Course } from './models/Course.js';
import { Enrollment } from './models/Enrollment.js';
import { Attendance } from './models/Attendance.js';
export const resources = {
  students: { model: Student, fields: ['name', 'rollNumber', 'email', 'department', 'year', 'status'], sort: { name: 1 } },
  courses: { model: Course, fields: ['code', 'title', 'department', 'credits', 'instructor'], sort: { code: 1 } },
  enrollments: { model: Enrollment, fields: ['student', 'course', 'semester', 'score'], populate: ['student', 'course'] },
  attendance: { model: Attendance, fields: ['enrollment', 'date', 'status'], populate: [{ path: 'enrollment', populate: ['student', 'course'] }], sort: { date: -1 } }
};
