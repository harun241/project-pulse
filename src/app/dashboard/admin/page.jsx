'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/app/components/ProtectedRoute';

function AdminDashboardContent() {
  const router = useRouter();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('/api/projects/stats', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setProjects(data.stats || []);
      } catch (err) {
        setError('Failed to load projects');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    router.push('/');
  };

  const getStatus = (healthScore, endDate) => {
    if (new Date(endDate) < new Date()) return 'Completed';
    if (healthScore >= 80) return 'On Track';
    if (healthScore >= 50) return 'At Risk';
    return 'Critical';
  };

  if (loading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="flex h-[85vh] gap-6 p-6 max-w-7xl mx-auto">
      
  
      <div className="w-64 bg-gray-100 dark:bg-gray-800 p-4 rounded shadow flex flex-col">
        <button
          onClick={() => router.push('/dashboard/admin/create-project')}
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded mb-3"
        >
          + Create Project
        </button>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white py-2 rounded mb-6"
        >
          Logout
        </button>

        <h2 className="font-semibold mb-2">Total Projects</h2>
        <p className="text-2xl font-bold">{projects.length}</p>
      </div>

 
      <div className="flex-1 bg-white dark:bg-gray-900 p-6 rounded shadow overflow-x-auto">
        <h1 className="text-2xl font-bold mb-4">Project Overview</h1>

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-700">
              <th className="p-2 text-left">Project</th>
              <th className="p-2 text-left">Timeline</th>
              <th className="p-2 text-left">Client</th>
              <th className="p-2 text-left">Employees</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Health</th>
            </tr>
          </thead>

          <tbody>
            {projects.map((p) => (
              <tr
                key={p._id}
                className="border-b hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <td className="p-2">
                  <div className="font-semibold">{p.name}</div>
                  <div className="text-sm text-gray-500">{p.description}</div>
                </td>

                <td className="p-2">
                  {new Date(p.startDate).toLocaleDateString()} –{' '}
                  {new Date(p.endDate).toLocaleDateString()}
                </td>

                <td className="p-2">{p.client?.name || 'N/A'}</td>

                <td className="p-2">{p.employees?.length || 0}</td>

                <td className="p-2">
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      getStatus(p.healthScore, p.endDate) === 'On Track'
                        ? 'bg-green-100 text-green-700'
                        : getStatus(p.healthScore, p.endDate) === 'At Risk'
                        ? 'bg-yellow-100 text-yellow-700'
                        : getStatus(p.healthScore, p.endDate) === 'Critical'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    {getStatus(p.healthScore, p.endDate)}
                  </span>
                </td>

                <td className="p-2 font-semibold">
                  {p.healthScore ?? 0}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <ProtectedRoute allowedRoles={['admin']}>
      <AdminDashboardContent />
    </ProtectedRoute>
  );
}
