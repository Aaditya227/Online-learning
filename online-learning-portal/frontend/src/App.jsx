import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import UploadCourse from './pages/UploadCourse';
import EnrolledCourses from './pages/EnrolledCourses';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload" element={<UploadCourse />} />
        <Route path="/my-courses" element={<EnrolledCourses />} />
      </Routes>
    </Router>
  );
}

export default App;
