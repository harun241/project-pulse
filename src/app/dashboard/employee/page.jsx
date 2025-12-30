'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/app/components/ProtectedRoute';
import EmployeeProjectCard from '../shared/employeeCard';

function Loader() {
  return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 border-b-4 "></div>
    </div>
  );
}

export default function EmployeeDashboard() {
  return (
    <ProtectedRoute allowedRoles={['employee']}>
      <EmployeeDashboardContent />
    </ProtectedRoute>
  );
}

function EmployeeDashboardContent() {
  const [projects, setProjects] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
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
          cache: 'no-store',
        });

        const data = await res.json();

        const assignedProjects = (data.stats || []).filter(
          (p) => Array.isArray(p.employees) && p.employees.some((e) => e._id === user._id)
        );

        setProjects(assignedProjects);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    router.push('/login');
  };

  if (!user || loading) return <Loader />;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Employee Dashboard</h1>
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
        <div className="grid gap-4">
          {projects.map((project) => (
            <EmployeeProjectCard key={project._id} project={project} user={user} />
          ))}
        </div>
      )}
    </div>
  );
}
