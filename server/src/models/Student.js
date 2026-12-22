import mongoose from 'mongoose';
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  rollNumber: { type: String, required: true, trim: true, uppercase: true, unique: true },
  email: { type: String, required: true, trim: true, lowercase: true, match: /^\S+@\S+\.\S+$/ },
  department: { type: String, required: true, trim: true, maxlength: 80 },
  year: { type: Number, required: true, min: 1, max: 6 },
  status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' }
}, { timestamps: true });
export const Student = mongoose.model('Student', studentSchema);
