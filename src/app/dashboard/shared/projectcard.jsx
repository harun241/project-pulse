'use client';
import { useState } from 'react';

export default function ProjectCard({ project, user }) {
  const [feedback, setFeedback] = useState('');
  const [flagged, setFlagged] = useState(false);
  const [message, setMessage] = useState('');

  
  const handleFeedbackSubmit = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/projects/${project._id}/feedback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ feedback, clientId: user._id }),
      });
      if (res.ok) {
        setMessage('Feedback submitted successfully!');
        setFeedback('');
      } else {
        setMessage('Failed to submit feedback.');
      }
    } catch (err) {
      console.error(err);
      setMessage('Error submitting feedback.');
    }
  };


  const handleFlagIssue = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/projects/${project._id}/flag`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ clientId: user._id }),
      });
      if (res.ok) {
        setFlagged(true);
        setMessage('Project flagged successfully!');
      } else {
        setMessage('Failed to flag project.');
      }
    } catch (err) {
      console.error(err);
      setMessage('Error flagging project.');
    }
  };

  return (
    <div className="border p-4 rounded mb-4 shadow-sm">
      <h2 className="text-xl font-semibold">{project.name}</h2>
      <p>{project.description}</p>
      <p>
        <strong>Start:</strong> {new Date(project.startDate).toLocaleDateString()}
      </p>
      <p>
        <strong>End:</strong> {new Date(project.endDate).toLocaleDateString()}
      </p>

      <div className="mt-4">
        <textarea
          className="border p-2 w-full rounded"
          placeholder="Submit weekly feedback..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        ></textarea>
        <button
          className="mt-2 px-4 py-2 bg-blue-600 text-white rounded"
          onClick={handleFeedbackSubmit}
        >
          Submit Feedback
        </button>
      </div>

      <div className="mt-2">
        <button
          className={`px-4 py-2 rounded ${flagged ? 'bg-red-400' : 'bg-red-600'} text-white`}
          onClick={handleFlagIssue}
          disabled={flagged}
        >
          {flagged ? 'Flagged' : 'Flag Issue'}
        </button>
      </div>

      {message && <p className="mt-2 text-green-600">{message}</p>}
    </div>
  );
}
