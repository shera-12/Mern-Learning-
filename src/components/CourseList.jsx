import { useEffect, useState } from 'react';
import api from '../axios';

export default function CourseList() {
  const [courses, setCourses] = useState([]);

  const fetchCourses = async () => {
    try {
      const res = await api.get('/courses');
      setCourses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchCourses(); }, []);

  return (
    <div className="p-4 border rounded-lg mb-4">
      <h2 className="text-xl font-bold mb-2">Courses</h2>
      {courses.map(course => (
        <div key={course._id} className="border-b py-2">
          <p className="font-semibold">{course.title}</p>
          <p className="text-sm text-gray-600">{course.instructor}</p>
          <p className="text-sm">{course.description}</p>
        </div>
      ))}
    </div>
  );
}