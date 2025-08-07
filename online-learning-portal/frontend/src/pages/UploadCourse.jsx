import React, { useState } from 'react';
import axios from 'axios';

function UploadCourse() {
  const [form, setForm] = useState({ title: '', description: '' });
  const [video, setVideo] = useState(null);
  const [pdf, setPdf] = useState(null);
  const token = localStorage.getItem('token');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('title', form.title);
    data.append('description', form.description);
    if (video) data.append('video', video);
    if (pdf) data.append('pdf', pdf);

    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/courses/create`, data, {
        headers: { Authorization: 'Bearer ' + token }
      });
      alert('Course uploaded');
    } catch (err) {
      alert('Upload failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Upload Course</h2>
      <input name="title" placeholder="Title" onChange={handleChange} required />
      <textarea name="description" placeholder="Description" onChange={handleChange} required />
      <input type="file" onChange={(e) => setVideo(e.target.files[0])} />
      <input type="file" onChange={(e) => setPdf(e.target.files[0])} />
      <button type="submit">Upload</button>
    </form>
  );
}

export default UploadCourse;
