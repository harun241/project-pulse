import { connectDB } from '@/lib/db';
import Project from '@/models/Project';
import User from '@/models/User';
import { verifyToken } from '@/utils/jwt';

export async function POST(req) {
  await connectDB();

  try {
    const token = req.headers.get('authorization')?.split(' ')[1];
    if (!token) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });

    const user = await verifyToken(token);
    if (!user || user.role !== 'admin') {
      return new Response(JSON.stringify({ error: 'Forbidden' }), { status: 403 });
    }

    const body = await req.json();
    const { name, description, startDate, endDate, employees, client } = body;

    if (!name || !description || !startDate || !endDate || !client) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400 });
    }


    const project = await Project.create({
      name,
      description,
      startDate,
      endDate,
      employees,
      client
    });


    if (employees && employees.length > 0) {
      await User.updateMany(
        { _id: { $in: employees } },
        { $push: { projects: project._id } }
      );
    }

    return new Response(JSON.stringify({ message: 'Project created', project }), { status: 201 });

  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
