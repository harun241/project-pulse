import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/User';
import { requireRole } from '@/lib/requirerole';


export async function GET(req) {
  const auth = requireRole(req, ['admin']);
  if (auth instanceof Response) return auth;

  await connectDB();

  const { searchParams } = new URL(req.url);
  const role = searchParams.get('role');
  const filter = role ? { role } : {};

  const users = await User.find(filter).select('_id name role');

  return NextResponse.json({ users });
}
