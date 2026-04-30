import { useState } from 'react';
import api from '../axios';

export default function CourseForm({ onSuccess }) {
  const [form, setForm] = useState({ title: '', description: '', instructor: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/courses', form);
      setForm({ title: '', description: '', instructor: '' });
      onSuccess();
    } catch (err) {
      alert(err.response?.data?.error || 'Error creating course');
    }
  };

  return (
    <div className="p-4 border rounded-lg mb-4">
      <h2 className="text-xl font-bold mb-2">Add Course</h2>
      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          type="text"
          placeholder="Title"
          className="border p-2 w-full rounded"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Description"
          className="border p-2 w-full rounded"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          type="text"
          placeholder="Instructor"
          className="border p-2 w-full rounded"
          value={form.instructor}
          onChange={(e) => setForm({ ...form, instructor: e.target.value })}
          required
        />
        <button type="submit" className="bg-green-600 text-white p-2 rounded w-full">
          Add Course
        </button>
      </form>
    </div>
  );
}