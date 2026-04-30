import { useEffect, useState } from 'react';
import api from '../axios';

export default function StudentList() {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    try {
      const res = await api.get('/students');
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchStudents(); }, []);

  return (
    <div className="p-4 border rounded-lg mb-4">
      <h2 className="text-xl font-bold mb-2">Students</h2>
      {students.map(student => (
        <div key={student._id} className="border-b py-2">
          <p className="font-semibold">{student.name}</p>
          <p className="text-sm text-gray-600">{student.email}</p>
          <p className="text-sm mt-1">
            Enrolled: {student.enrolledCourses?.map(c => c.title).join(', ') || 'None'}
          </p>
        </div>
      ))}
    </div>
  );
}