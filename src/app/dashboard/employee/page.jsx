'use client';
import { useEffect, useState } from 'react';
import ProtectedRoute from '@/app/components/ProtectedRoute';
import ProjectCard from '../shared/projectcard';

function EmployeeDashboardContent() {
  const [projects, setProjects] = useState([]);
  const [user, setUser] = useState(null);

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

        
        const assigned = (data.stats || []).filter(
          p => Array.isArray(p.employees) && p.employees.some(e => e._id === user._id)
        );

        setProjects(assigned);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProjects();
  }, [user]);

  if (!user) return <div>Loading...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Employee Dashboard</h1>
      {projects.length === 0 ? (
        <p>No assigned projects.</p>
      ) : (
        projects.map(p => <ProjectCard key={p._id} project={p} />)
      )}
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
