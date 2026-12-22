import mongoose from 'mongoose';
import { Student } from '../models/Student.js';
import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';
import { AppError } from '../domain/errors.js';
const references = { student: Student, course: Course, enrollment: Enrollment };
export function requireId(id) {
  if (!mongoose.isValidObjectId(id)) throw new AppError(400, 'Invalid record ID');
}
export async function checkReferences(data) {
  for (const [field, model] of Object.entries(references)) {
    if (data[field] == null) continue;
    requireId(data[field]);
    if (!await model.exists({ _id: data[field] })) throw new AppError(400, 'Referenced ' + field + ' does not exist');
  }
}
