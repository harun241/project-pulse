import Project from '@/models/Project';
import { verifyToken } from '@/utils/jwt';
import { connectDB } from '@/lib/db';

export async function POST(req) {
  await connectDB();

  try {
    const token = req.headers.get('authorization')?.split(' ')[1];
    if (!token) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });

    const decoded = verifyToken(token);
    if (decoded.role !== 'admin') return new Response(JSON.stringify({ error: 'Forbidden' }), { status: 403 });

    const { name, description, startDate, endDate, employees, client } = await req.json();

    // Initialize recentCheckIns for each assigned employee
    const recentCheckIns = employees.map(empId => ({
      employee: empId,
      progress: 0,
      confidence: 3
    }));

    const project = await Project.create({
      name,
      description,
      startDate,
      endDate,
      employees,
      client,
      healthScore: 0,
      recentCheckIns,
      flaggedRisks: []
    });

    return new Response(JSON.stringify({ message: 'Project created', project }), { status: 201 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
