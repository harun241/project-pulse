'use client';
import { useState } from 'react';

export default function EmployeeProjectCard({ project, user }) {
  const [summary, setSummary] = useState('');
  const [blockers, setBlockers] = useState('');
  const [confidence, setConfidence] = useState(3);
  const [completion, setCompletion] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [projectData, setProjectData] = useState(project);

  const handleCheckInSubmit = async () => {
    if (!summary) return alert('Please enter progress summary');

    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/projects/${project._id}/checkin`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json', 
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({
          employeeId: user._id,
          summary,
          blockers,
          confidence,
          completion
        })
      });

      if (!res.ok) throw new Error('Failed to submit check-in');

      const updatedProject = await res.json(); 

   
      setProjectData(updatedProject);

      alert('Weekly check-in submitted!');
      setSummary('');
      setBlockers('');
      setConfidence(3);
      setCompletion(0);
    } catch (err) {
      console.error(err);
      alert('Error submitting check-in.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6 border rounded-xl shadow-md bg-white dark:bg-gray-800 transition-colors">
      <h2 className="text-xl font-bold mb-2 text-gray-800 dark:text-gray-100">{projectData.name}</h2>
      <p className="mb-4 text-gray-600 dark:text-gray-300">{projectData.description}</p>

      <div className="flex flex-wrap gap-4 mb-4">
        <div className="text-sm font-medium text-gray-700 dark:text-gray-200">
          <span className="font-semibold">Health Score:</span> {projectData.healthScore ?? 0}
        </div>
        <div className="text-sm font-medium text-gray-700 dark:text-gray-200">
          <span className="font-semibold">Open Risks:</span> {projectData.flaggedRisks?.length || 0}
        </div>
      </div>

      <div className="space-y-3">
        <textarea
          value={summary}
          onChange={e => setSummary(e.target.value)}
          placeholder="Progress summary"
          className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2 text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          rows={2}
        />
        <textarea
          value={blockers}
          onChange={e => setBlockers(e.target.value)}
          placeholder="Blockers / Challenges"
          className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2 text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          rows={2}
        />
        <div className="flex gap-4 items-center">
          <input
            type="number"
            min={1}
            max={5}
            value={confidence}
            onChange={e => setConfidence(Number(e.target.value))}
            placeholder="Confidence"
            className="w-20 border border-gray-300 dark:border-gray-600 rounded-lg p-1 text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          />
          <input
            type="number"
            min={0}
            max={100}
            value={completion}
            onChange={e => setCompletion(Number(e.target.value))}
            placeholder="Completion %"
            className="w-24 border border-gray-300 dark:border-gray-600 rounded-lg p-1 text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          />
        </div>
        <button
          onClick={handleCheckInSubmit}
          disabled={submitting}
          className={`
            w-full px-4 py-2 rounded-lg text-white font-semibold
            bg-blue-600 hover:bg-blue-700 active:bg-blue-800
            disabled:bg-gray-400 disabled:cursor-not-allowed
            flex justify-center items-center gap-2 transition-colors duration-200
          `}
        >
          {submitting && (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          )}
          {submitting ? 'Submitting...' : 'Submit Weekly Check-In'}
        </button>
      </div>
    </div>
  );
}
