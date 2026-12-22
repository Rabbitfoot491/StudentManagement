import mongoose from 'mongoose';
const enrollmentSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  semester: { type: Number, required: true, min: 1, max: 12 },
  score: { type: Number, min: 0, max: 100, default: null }
}, { timestamps: true });
enrollmentSchema.index({ student: 1, course: 1, semester: 1 }, { unique: true });
export const Enrollment = mongoose.model('Enrollment', enrollmentSchema);
