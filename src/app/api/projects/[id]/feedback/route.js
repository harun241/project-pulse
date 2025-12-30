import Project from '@/models/Project';
import { connectDB } from '@/lib/db';

export async function POST(req, { params }) {
  await connectDB();


  const resolvedParams = await params;  
  const { id } = resolvedParams;

  const { feedback, clientId } = await req.json();

  try {
    const project = await Project.findById(id);
    if (!project)
      return new Response(JSON.stringify({ message: 'Project not found' }), { status: 404 });

    project.feedbacks = project.feedbacks || [];
    project.feedbacks.push({ client: clientId, feedback, date: new Date() });
    await project.save();

    return new Response(JSON.stringify({ message: 'Feedback submitted' }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ message: 'Server error' }), { status: 500 });
  }
}
