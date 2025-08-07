import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Dashboard() {
  const [courses, setCourses] = useState([]);
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/courses`)
      .then(res => setCourses(res.data))
      .catch(err => console.error(err));
  }, []);

  const enroll = async (id) => {
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/courses/enroll/${id}`, {}, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      alert('Enrolled successfully');
    } catch (err) {
      alert('Enrollment failed');
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Course Catalog</h2>

      {role === 'Instructor' && <a href="/upload">Upload New Course</a>}
      {role === 'Student' && <a href="/my-courses">My Courses</a>}

      <ul>
        {courses.map(course => (
          <li key={course._id}>
            <strong>{course.title}</strong> - {course.description}
            {role === 'Student' && (
              <button onClick={() => enroll(course._id)} style={{ marginLeft: '10px' }}>
                Enroll
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;

