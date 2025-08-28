import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function Dashboard() {
  const router = useRouter();
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) router.push('/login');
  }, [router]);
  return (
    <div className="p-8">
      <h1 className="text-3xl mb-4">Dashboard</h1>
      <p>Welcome, Admin!</p>
      {/* Add navigation to Agent Management, CSV Upload, Distributed Lists */}
    </div>
  );
}
