'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/app/components/ProtectedRoute';


function AdminDashboardContent() {
  const router = useRouter();
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Please login first.');
        setLoading(false);
        return;
      }

      try {
        const res = await fetch('/api/projects/stats', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        const projectsData = data.stats || [];
        setProjects(projectsData);
        setSelectedProject(projectsData[0] || null);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch projects.');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="p-6 max-w-7xl mx-auto flex gap-6">
     
      <div className="w-1/4 bg-gray-100 dark:bg-gray-800 p-4 rounded shadow h-[80vh] flex flex-col">
        <button
          onClick={() => router.push('/dashboard/admin/create-project')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg mb-4"
        >
          Create Project
        </button>

        <h2 className="text-xl font-semibold mb-4">Projects</h2>
        {projects.length === 0 && <p>No projects available.</p>}
        <ul className="space-y-2 flex-1 overflow-y-auto">
          {projects.map((project) => (
            <li
              key={project._id}
              onClick={() => setSelectedProject(project)}
              className={`p-2 rounded cursor-pointer ${
                selectedProject?._id === project._id
                  ? 'bg-blue-600 text-white'
                  : 'hover:bg-blue-100 dark:hover:bg-gray-700'
              }`}
            >
              {project.name}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex-1 bg-gray-50 dark:bg-gray-900 p-6 rounded shadow h-[80vh] overflow-y-auto">
        {selectedProject ? (
          <>
            <h1 className="text-2xl font-bold mb-4">{selectedProject.name}</h1>
            <p className="mb-2"><strong>Description:</strong> {selectedProject.description}</p>
            <p className="mb-2"><strong>Health Score:</strong> {selectedProject.healthScore ?? 0}</p>
            <p className="mb-2"><strong>Start Date:</strong> {selectedProject.startDate}</p>
            <p className="mb-2"><strong>End Date:</strong> {selectedProject.endDate}</p>

            <div className="mt-4">
              <h2 className="text-xl font-semibold mb-2">Recent Check-Ins</h2>
              {selectedProject.recentCheckIns?.length === 0 ? (
                <p>No recent check-ins.</p>
              ) : (
                <ul className="space-y-2">
                  {selectedProject.recentCheckIns.map((check, idx) => (
                    <li key={idx} className="p-2 bg-blue-100 dark:bg-blue-900 rounded">
                      <p><strong>Employee:</strong> {check.employeeName}</p>
                      <p><strong>Progress:</strong> {check.progress}%</p>
                      <p><strong>Confidence:</strong> {check.confidence}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-4">
              <h2 className="text-xl font-semibold mb-2">Flagged Risks</h2>
              {selectedProject.flaggedRisks?.length === 0 ? (
                <p>No flagged risks.</p>
              ) : (
                <ul className="space-y-2">
                  {selectedProject.flaggedRisks.map((risk, idx) => (
                    <li key={idx} className="p-2 bg-red-100 dark:bg-red-900 rounded">
                      <p><strong>Title:</strong> {risk.title}</p>
                      <p><strong>Severity:</strong> {risk.severity}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        ) : (
          <p>Select a project from the left to see details.</p>
        )}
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
