import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Distributed() {
  const [lists, setLists] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLists = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('/api/agents', { headers: { Authorization: `Bearer ${token}` } });
        // For each agent, fetch their distributed list
        const agentLists = await Promise.all(res.data.map(async agent => {
          const listRes = await axios.get(`/api/distributed/${agent._id}`, { headers: { Authorization: `Bearer ${token}` } });
          return { agent, items: listRes.data.items };
        }));
        setLists(agentLists);
      } catch (err) {
        setError('Failed to fetch distributed lists');
      }
    };
    fetchLists();
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-2xl mb-4">Distributed Lists</h2>
      {error && <div className="text-red-500 mb-2">{error}</div>}
      {lists.map(({ agent, items }) => (
        <div key={agent._id} className="mb-4">
          <h3 className="text-xl">{agent.name} ({agent.email})</h3>
          <ul>
            {items.map((item, idx) => (
              <li key={idx}>{item.firstName} - {item.phone} - {item.notes}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
