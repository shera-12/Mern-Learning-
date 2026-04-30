import { useState, useEffect } from 'react';
import api from './axios';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import CourseForm from './components/CourseForm';
import CourseList from './components/CourseList';
import EnrollmentForm from './components/EnrollmentForm';

function App() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);

  const fetchData = async () => {
    try {
      const [sRes, cRes] = await Promise.all([
        api.get('/students'),
        api.get('/courses')
      ]);
      setStudents(sRes.data);
      setCourses(cRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchData(); }, []);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Online Learning Platform</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <StudentForm onSuccess={fetchData} />
          <CourseForm onSuccess={fetchData} />
          <EnrollmentForm
            students={students}
            courses={courses}
            onSuccess={fetchData}
          />
        </div>
        <div>
          <StudentList />
          <CourseList />
        </div>
      </div>
    </div>
  );
}

export default App;