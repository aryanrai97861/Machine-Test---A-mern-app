import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Agents() {
  const [agents, setAgents] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('/api/agents', { headers: { Authorization: `Bearer ${token}` } });
        setAgents(res.data);
      } catch (err) {
        setError('Failed to fetch agents');
      }
    };
    fetchAgents();
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/agents', form, { headers: { Authorization: `Bearer ${token}` } });
      setForm({ name: '', email: '', mobile: '', password: '' });
      setError('');
      // Refresh agent list
      const res = await axios.get('/api/agents', { headers: { Authorization: `Bearer ${token}` } });
      setAgents(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add agent');
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl mb-4">Agents</h2>
      <form onSubmit={handleSubmit} className="mb-4">
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} className="mr-2 p-2 border rounded" required />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="mr-2 p-2 border rounded" required />
        <input name="mobile" placeholder="Mobile" value={form.mobile} onChange={handleChange} className="mr-2 p-2 border rounded" required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} className="mr-2 p-2 border rounded" required />
        <button type="submit" className="bg-green-500 text-white p-2 rounded">Add Agent</button>
      </form>
      {error && <div className="text-red-500 mb-2">{error}</div>}
      <ul>
        {agents.map(agent => (
          <li key={agent._id} className="mb-2">{agent.name} - {agent.email} - {agent.mobile}</li>
        ))}
      </ul>
    </div>
  );
}
