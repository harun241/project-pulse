'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateProjectPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [selectedClient, setSelectedClient] = useState('');

  const [employees, setEmployees] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch employees and clients
  useEffect(() => {
    const fetchUsers = async (role, setState) => {
      try {
        const token = localStorage.getItem('token');
        if (!token) throw new Error('No token found, please login');

        const res = await fetch(`/api/users?role=${role}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          const errData = await res.text();
          console.error(`${role.toUpperCase()} FETCH ERROR:`, errData);
          throw new Error(`Failed to fetch ${role}s`);
        }

        const data = await res.json();
        setState(data.users || []);
      } catch (err) {
        console.error(`${role.toUpperCase()} FETCH ERROR:`, err.message);
      }
    };

    fetchUsers('employee', setEmployees);
    fetchUsers('client', setClients);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!selectedClient) {
      setError('Client selection is required.');
      return;
    }

    if (selectedEmployees.length === 0) {
      setError('Please select at least one employee.');
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/projects/admin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name,
          description,
          startDate,
          endDate,
          client: selectedClient,
          employees: selectedEmployees,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Project creation failed.');
        console.error('CREATE PROJECT ERROR:', data);
      } else {
        setSuccess('Project created successfully!');
        console.log('CREATE PROJECT SUCCESS:', data.project);
        setTimeout(() => router.push('/dashboard/admin'), 1200);
      }
    } catch (err) {
      console.error('SUBMIT ERROR:', err);
      setError('Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-6">Create New Project</h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}
      {success && <p className="text-green-500 mb-4">{success}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          required
          placeholder="Project Name"
          className="w-full px-4 py-2 border rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          required
          placeholder="Project Description"
          className="w-full px-4 py-2 border rounded"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="flex gap-4">
          <input
            type="date"
            required
            className="flex-1 px-4 py-2 border rounded"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
          <input
            type="date"
            required
            className="flex-1 px-4 py-2 border rounded"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>


        <label className="block font-medium text-gray-700 dark:text-gray-200">
          Assign Employees
        </label>
        <select
          multiple
          className="w-full px-4 py-2 border rounded h-40"
          value={selectedEmployees}
          onChange={(e) =>
            setSelectedEmployees(
              Array.from(e.target.selectedOptions, (option) => option.value)
            )
          }
        >
          {employees.map((emp) => (
            <option key={emp._id} value={emp._id}>
              {emp.name}
            </option>
          ))}
        </select>

        {/* Client */}
        <label className="block font-medium text-gray-700 dark:text-gray-200">
          Assign Client
        </label>
        <select
          required
          className="w-full px-4 py-2 border rounded"
          value={selectedClient}
          onChange={(e) => setSelectedClient(e.target.value)}
        >
          <option value="">Select Client</option>
          {clients.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          {loading ? 'Creating...' : 'Create Project'}
        </button>
      </form>
    </div>
  );
}
