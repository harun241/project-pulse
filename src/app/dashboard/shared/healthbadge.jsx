'use client';
import React from 'react';

export default function HealthBadge({ score }) {
  let status = 'On Track', color = 'green';
  if (score < 50) { status = 'Critical'; color = 'red'; }
  else if (score < 80) { status = 'At Risk'; color = 'yellow'; }

  return (
    <span className={`px-2 py-1 rounded text-white bg-${color}-500 text-sm`}>
      {status} ({score.toFixed(0)}%)
    </span>
  );
}
