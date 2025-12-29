import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

export function requireRole(req, allowedRoles) {
  const auth = req.headers.get('authorization');
  if (!auth) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const token = auth.split(' ')[1];

  let user;
  try {
    user = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
  }

  if (!allowedRoles.includes(user.role)) {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  return user;
}
