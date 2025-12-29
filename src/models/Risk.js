import mongoose from 'mongoose';

const RiskSchema = new mongoose.Schema({
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
  title: String,
  severity: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Low' },
  status: { type: String, enum: ['Open', 'Resolved'], default: 'Open' },
  mitigation: String,
  createdAt: { type: Date, default: Date.now },
});

export const Risk = mongoose.models.Risk || mongoose.model('Risk', RiskSchema);
