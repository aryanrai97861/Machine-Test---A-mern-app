import { useState } from 'react';
import axios from 'axios';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleFileChange = e => setFile(e.target.files[0]);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!file) return setError('Please select a file');
    const formData = new FormData();
    formData.append('file', file);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('/api/upload', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      setMessage(res.data.message);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed');
      setMessage('');
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl mb-4">Upload & Distribute List</h2>
      <form onSubmit={handleSubmit}>
        <input type="file" accept=".csv,.xlsx,.xls" onChange={handleFileChange} className="mb-2" />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">Upload</button>
      </form>
      {message && <div className="text-green-500 mt-2">{message}</div>}
      {error && <div className="text-red-500 mt-2">{error}</div>}
    </div>
  );
}
