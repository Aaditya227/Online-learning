import React, { useEffect, useState } from 'react';
import axios from 'axios';

function EnrolledCourses() {
  const [courses, setCourses] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/courses/enrolled`, {
      headers: { Authorization: 'Bearer ' + token }
    }).then(res => setCourses(res.data));
  }, []);

  return (
    <div>
      <h2>My Enrolled Courses</h2>
      <ul>
        {courses.map(course => (
          <li key={course._id}>
            {course.title} - {course.description}
            <div>
              {course.video && <video controls width="320" src={`http://localhost:5000/${course.video}`}></video>}
              {course.pdf && <a href={`http://localhost:5000/${course.pdf}`} target="_blank">View PDF</a>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default EnrolledCourses;
