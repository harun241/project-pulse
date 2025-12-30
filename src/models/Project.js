import mongoose from 'mongoose';

const CheckInSchema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  summary: { type: String },
  progress: { type: Number, default: 0 }, 
  confidence: { type: Number, default: 3 },
  createdAt: { type: Date, default: Date.now }
});

const ProjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  employees: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], 
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, 
  status: {
    type: String,
    enum: ['On Track', 'At Risk', 'Critical', 'Completed'],
    default: 'On Track'
  },
  healthScore: { type: Number, default: 0 },
  recentCheckIns: [CheckInSchema],
  flaggedRisks: [
    {
      title: String,
      severity: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Low' }
    }
  ]
}, { timestamps: true });

export default mongoose.models.Project || mongoose.model('Project', ProjectSchema);
