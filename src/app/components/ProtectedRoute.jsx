'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ProtectedRoute({ allowedRoles = [], children }) {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userInfo = JSON.parse(localStorage.getItem('user'));

    if (!token || !userInfo) {
      router.replace('/login');
      return;
    }


    if (allowedRoles.length && !allowedRoles.includes(userInfo.role)) {
      router.replace(`/dashboard/${userInfo.role}`);
      return;
    }

    setUser(userInfo);
  }, [router, allowedRoles]);

  if (!user) return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  return children;
}
