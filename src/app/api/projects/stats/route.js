// src/app/api/projects/stats/route.js
import Project from '@/models/Project';
import {CheckIn} from '@/models/CheckIn';
import {Risk} from '@/models/Risk';
import { connectDB } from '@/lib/db';
import User from '@/models/User'; 

export async function GET(req) {
  await connectDB();

  try {
    // Fetch projects and populate employee and client names
    const projects = await Project.find()
      .populate('employees', 'name')
      .populate('client', 'name')
      .lean();

    const stats = await Promise.all(
      projects.map(async (project) => {
        // Fetch recent check-ins
        const recentCheckIns = await CheckIn.find({ project: project._id })
          .sort({ createdAt: -1 })
          .limit(5)
          .populate('employee', 'name') // populate employee name if reference
          .lean();

        // Fetch flagged risks
        const flaggedRisks = await Risk.find({ project: project._id, status: 'Open' }).lean();

        // Calculate health score (average confidence * 20)
        const healthScore =
          recentCheckIns.length > 0
            ? (recentCheckIns.reduce((sum, ci) => sum + (ci.confidence || 0), 0) / recentCheckIns.length) * 20
            : 0;

        return {
          _id: project._id,
          name: project.name,
          description: project.description,
          startDate: project.startDate,
          endDate: project.endDate,
          client: project.client, // populated client { _id, name }
          employees: project.employees, // populated employees [{ _id, name }]
          healthScore,
          recentCheckIns: recentCheckIns.map(ci => ({
            _id: ci._id,
            employeeName: ci.employee?.name || 'Unknown',
            progress: ci.progress,
            confidence: ci.confidence,
            createdAt: ci.createdAt,
          })),
          flaggedRisks,
        };
      })
    );

    return new Response(JSON.stringify({ stats }), { status: 200 });
  } catch (err) {
    console.error('GET PROJECTS ERROR:', err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
