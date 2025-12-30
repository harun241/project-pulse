'use client';
import { useState } from 'react';

export default function EmployeeProjectCard({ project, user }) {
  const [summary, setSummary] = useState('');
  const [blockers, setBlockers] = useState('');
  const [confidence, setConfidence] = useState(3);
  const [completion, setCompletion] = useState(0);
  const [submitting, setSubmitting] = useState(false);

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
    <div className="p-6 border rounded shadow bg-white dark:bg-gray-800">
      <h2 className="text-xl font-bold mb-2">{project.name}</h2>
      <p className="text-gray-600 dark:text-gray-300 mb-2">{project.description}</p>

      <div className="flex flex-wrap gap-4 mb-4">
        <div className="text-sm font-medium">
          <span className="font-bold">Health Score:</span> {project.healthScore}
        </div>
        <div className="text-sm font-medium">
          <span className="font-bold">Open Risks:</span> {project.flaggedRisks?.length || 0}
        </div>
      </div>

      
      <div className="space-y-3">
        <textarea
          value={summary}
          onChange={e => setSummary(e.target.value)}
          placeholder="Progress summary"
          className="w-full border rounded p-2"
          rows={2}
        />
        <textarea
          value={blockers}
          onChange={e => setBlockers(e.target.value)}
          placeholder="Blockers / Challenges"
          className="w-full border rounded p-2"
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
            className="w-20 border rounded p-1"
          />
          <input
            type="number"
            min={0}
            max={100}
            value={completion}
            onChange={e => setCompletion(Number(e.target.value))}
            placeholder="Completion %"
            className="w-24 border rounded p-1"
          />
        </div>
        <button
          onClick={handleCheckInSubmit}
          disabled={submitting}
          className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          {submitting ? 'Submitting...' : 'Submit Weekly Check-In'}
        </button>
      </div>
    </div>
  );
}
