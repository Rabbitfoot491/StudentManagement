import { Enrollment } from '../models/Enrollment.js';
import { Attendance } from '../models/Attendance.js';
import { AppError } from '../domain/errors.js';
export async function checkDeletion(resource, id) {
  const dependency = resource === 'students' ? Enrollment.exists({ student: id })
    : resource === 'courses' ? Enrollment.exists({ course: id })
    : resource === 'enrollments' ? Attendance.exists({ enrollment: id }) : null;
  if (dependency && await dependency) throw new AppError(409, 'Remove dependent records first');
}
