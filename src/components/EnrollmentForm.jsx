import { useState } from 'react';
import api from '../axios';

export default function EnrollmentForm({ students, courses, onSuccess }) {
  const [form, setForm] = useState({ studentId: '', courseId: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/enroll', form);
      setForm({ studentId: '', courseId: '' });
      onSuccess();
      alert('Enrolled successfully');
    } catch (err) {
      alert(err.response?.data?.error || 'Error enrolling');
    }
  };

  return (
    <div className="p-4 border rounded-lg mb-4">
      <h2 className="text-xl font-bold mb-2">Enroll Student in Course</h2>
      <form onSubmit={handleSubmit} className="space-y-2">
        <select
          className="border p-2 w-full rounded"
          value={form.studentId}
          onChange={(e) => setForm({ ...form, studentId: e.target.value })}
          required
        >
          <option value="">Select Student</option>
          {students.map(s => (
            <option key={s._id} value={s._id}>{s.name}</option>
          ))}
        </select>
        <select
          className="border p-2 w-full rounded"
          value={form.courseId}
          onChange={(e) => setForm({ ...form, courseId: e.target.value })}
          required
        >
          <option value="">Select Course</option>
          {courses.map(c => (
            <option key={c._id} value={c._id}>{c.title}</option>
          ))}
        </select>
        <button type="submit" className="bg-orange-600 text-white p-2 rounded w-full">
          Enroll
        </button>
      </form>
    </div>
  );
}