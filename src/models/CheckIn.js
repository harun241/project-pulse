
import mongoose from 'mongoose';

const CheckInSchema = new mongoose.Schema({
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
  employee: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  summary: String,
  confidence: { type: Number, default: 3 },
  progress: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.CheckIn || mongoose.model('CheckIn', CheckInSchema);
