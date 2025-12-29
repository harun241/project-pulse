import mongoose from 'mongoose';

const CheckInSchema = new mongoose.Schema({
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  employee: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  progress: { type: Number, required: true, min: 0, max: 100 },
  confidence: { type: Number, required: true, min: 1, max: 5 },
  blockers: { type: String, default: '' },
  notes: { type: String, default: '' },
}, { timestamps: true });

const CheckIn = mongoose.models.CheckIn || mongoose.model('CheckIn', CheckInSchema);
export { CheckIn }; 
