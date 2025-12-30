import { connectDB } from '@/lib/db';
import CheckIn from '@/models/CheckIn'; 
import Project from '@/models/Project';
import mongoose from 'mongoose';

export async function POST(req, { params }) {
  await connectDB();
  const { id } = await params; 
  const { employeeId, summary, confidence, completion } = await req.json();

  const project = await Project.findById(id);
  if (!project) return new Response(JSON.stringify({ message: 'Project not found' }), { status: 404 });


  const checkin = new CheckIn({
    project: project._id,
    employee: new mongoose.Types.ObjectId(employeeId),
    summary,
    confidence,
    progress: completion,
    createdAt: new Date()
  });

  await checkin.save();

 
  const checkins = await CheckIn.find({ project: project._id });
  const avgConfidence = checkins.reduce((sum, c) => sum + c.confidence, 0) / checkins.length;
  project.healthScore = Math.round(avgConfidence * 20);
  await project.save();

  return new Response(JSON.stringify({ message: 'Check-in saved', checkin }), { status: 200 });
}
