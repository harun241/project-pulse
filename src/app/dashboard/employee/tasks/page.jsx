'use client';
import { useEffect, useState } from 'react';

export default function EmployeeTasks() {
  const [checkIns, setCheckIns] = useState([]);

  useEffect(() => {
    fetch('/api/checkins/my') 
      .then(res => res.json())
      .then(data => setCheckIns(data.checkIns || []))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Pending Check-Ins</h1>
      {checkIns.map(c => (
        <div key={c._id} className="p-4 mb-2 bg-gray-100 dark:bg-gray-700 rounded">
          <p>Project: {c.projectName}</p>
          <p>Progress: {c.progress}%</p>
          <p>Confidence: {c.confidence}</p>
        </div>
      ))}
    </div>
  );
}
