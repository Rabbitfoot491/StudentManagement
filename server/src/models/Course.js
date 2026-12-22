import mongoose from 'mongoose';
const courseSchema = new mongoose.Schema({
  code: { type: String, required: true, trim: true, uppercase: true, unique: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  department: { type: String, required: true, trim: true },
  credits: { type: Number, required: true, min: 1, max: 12 },
  instructor: { type: String, required: true, trim: true }
}, { timestamps: true });
export const Course = mongoose.model('Course', courseSchema);
