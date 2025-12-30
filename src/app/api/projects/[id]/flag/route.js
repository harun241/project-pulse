import Project from '@/models/Project';
import { connectDB } from '@/lib/db';

export async function POST(req, { params }) {
  await connectDB();

  const resolvedParams = await params;  
  const { id } = resolvedParams;

  const { clientId } = await req.json();

  try {
    const project = await Project.findById(id);
    if (!project)
      return new Response(JSON.stringify({ message: 'Project not found' }), { status: 404 });

    project.flagged = project.flagged || [];
    if (!project.flagged.includes(clientId)) {
      project.flagged.push(clientId);
    }
    await project.save();

    return new Response(JSON.stringify({ message: 'Project flagged' }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ message: 'Server error' }), { status: 500 });
  }
}
