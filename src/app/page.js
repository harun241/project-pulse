'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ activeProjects: 0, clientFeedbacks: 0, atRiskProjects: 0 });
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userInfo = JSON.parse(localStorage.getItem('user'));

    if (!token || !userInfo) {
      router.replace('/login');
      return;
    }

 
    switch (userInfo.role) {
      case 'admin':
        router.replace('/dashboard/admin');
        return;
      case 'employee':
        router.replace('/dashboard/employee');
        return;
      case 'client':
        setUser(userInfo); 
        break;
      default:
        router.replace('/login');
        return;
    }

    fetchStats(token).finally(() => setLoading(false));
  }, [router]);

  const fetchStats = async (token) => {
    try {
      const res = await fetch('/api/projects/stats', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to fetch stats');

      const data = await res.json();
      const projects = data.stats || [];
      const atRisk = projects.filter(p => p.healthScore >= 60 && p.healthScore < 80).length;

      setStats({
        activeProjects: projects.length,
        clientFeedbacks: 34,
        atRiskProjects: atRisk,
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.replace('/login');
  };

  if (loading) return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  if (!user) return null;

  return (
    <div className="flex min-h-screen items-center justify-center dark:bg-black font-sans">
      <main className="flex flex-col w-full max-w-4xl py-16 px-8 bg-white dark:bg-black">
        <h1 className="text-4xl font-bold text-black dark:text-white mb-8">ProjectPulse</h1>
        <button
          onClick={handleLogout}
          className="mb-8 h-12 px-6 bg-red-500 font-medium rounded-full hover:bg-red-600 transition-colors"
        >
          Logout
        </button>

        <section className="mb-16 max-w-2xl">
          <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">Welcome, {user.name}</h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-7">
            Track your projects, monitor client feedback, and stay on top of delivery risks.
          </p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-4xl">
          <div className="p-6 dark:bg-zinc-900 rounded-lg text-center">
            <h3 className="text-xl font-semibold text-white">{stats.activeProjects}</h3>
            <p className="text-zinc-400">Active Projects</p>
          </div>
          <div className="p-6 dark:bg-zinc-900 rounded-lg text-center">
            <h3 className="text-xl font-semibold text-white">{stats.clientFeedbacks}</h3>
            <p className="text-zinc-400">Client Feedbacks</p>
          </div>
          <div className="p-6 dark:bg-zinc-900 rounded-lg text-center">
            <h3 className="text-xl font-semibold text-white">{stats.atRiskProjects}</h3>
            <p className="text-zinc-400">At-Risk Projects</p>
          </div>
        </section>
      </main>
    </div>
  );
}
