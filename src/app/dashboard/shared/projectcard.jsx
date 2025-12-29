'use client';
import React from 'react';
import HealthBadge from './healthbadge';


export default function ProjectCard({ project }) {
  return (
    <div className="bg-white dark:bg-gray-700 rounded-lg shadow p-4 mb-4">
      <h2 className="text-xl font-bold">{project.name}</h2>
      <p className="text-gray-600 dark:text-gray-300">{project.description}</p>
      <p className="text-sm">
        Timeline: {project.startDate?.slice(0,10) || 'N/A'} - {project.endDate?.slice(0,10) || 'N/A'}
      </p>
      <p className="text-sm">
        Client: {project.client?.name || 'N/A'}
      </p>
      <p className="text-sm">
        Employees: {project.employees?.map(e => e.name).join(', ') || 'N/A'}
      </p>
      <HealthBadge score={project.healthScore} />
    </div>
  );
}
