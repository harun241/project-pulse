'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/app/components/ProtectedRoute';
import ProjectCard from '../shared/projectCard';

function ClientDashboardContent() {
  const [projects, setProjects] = useState([]);
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) setUser(storedUser);
  }, []);

  useEffect(() => {
    if (!user) return;

    const fetchProjects = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('/api/projects/stats', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        const assigned = data.stats.filter(
          (p) => p.client?._id.toString() === user._id.toString()
        );
        setProjects(assigned);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProjects();
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Client Dashboard</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {projects.length === 0 ? (
        <p>No assigned projects.</p>
      ) : (
        projects.map((p) => <ProjectCard key={p._id} project={p} user={user} />)
      )}
    </div>
  );
}

export default function ClientDashboard() {
  return (
    <ProtectedRoute allowedRoles={['client']}>
      <ClientDashboardContent />
    </ProtectedRoute>
  );
}
