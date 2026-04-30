import { useState } from 'react';
import api from '../axios';

export default function StudentForm({ onSuccess }) {
  const [form, setForm] = useState({ name: '', email: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/students', form);
      setForm({ name: '', email: '' });
      onSuccess();
    } catch (err) {
      alert(err.response?.data?.error || 'Error creating student');
    }
  };

  return (
    <div className="p-4 border rounded-lg mb-4">
      <h2 className="text-xl font-bold mb-2">Add Student</h2>
      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          type="text"
          placeholder="Name"
          className="border p-2 w-full rounded"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full rounded"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <button type="submit" className="bg-blue-600 text-white p-2 rounded w-full">
          Add Student
        </button>
      </form>
    </div>
  );
}