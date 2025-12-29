'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export function useAuth(roleRequired) {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    if (!token || !role) {
      router.push('/login');
      return;
    }

    if (roleRequired && role !== roleRequired) {
      router.push('/dashboard'); 
      return;
    }

    setLoading(false);
  }, [roleRequired, router]);

  return loading;
}
