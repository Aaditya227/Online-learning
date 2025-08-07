const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const verify = require('../verifyToken');

router.post('/create', verify, async (req, res) => {
  if (req.user.role !== 'Instructor') return res.status(403).json({ message: 'Only instructors can upload' });
  const { title, description } = req.body;
  const video = req.files?.video;
  const pdf = req.files?.pdf;

  const course = new Course({ title, description, instructor: req.user.id });

  if (video) {
    const videoPath = `uploads/${Date.now()}_${video.name}`;
    await video.mv(videoPath);
    course.video = videoPath;
  }

  if (pdf) {
    const pdfPath = `uploads/${Date.now()}_${pdf.name}`;
    await pdf.mv(pdfPath);
    course.pdf = pdfPath;
  }

  await course.save();
  res.status(201).json(course);
});

router.get('/', async (req, res) => {
  const courses = await Course.find().populate('instructor', 'name');
  res.json(courses);
});

router.post('/enroll/:id', verify, async (req, res) => {
  if (req.user.role !== 'Student') return res.status(403).json({ message: 'Only students can enroll' });
  const course = await Course.findById(req.params.id);
  if (!course.students.includes(req.user.id)) {
    course.students.push(req.user.id);
    await course.save();
  }
  res.json({ message: 'Enrolled' });
});

router.get('/enrolled', verify, async (req, res) => {
  const courses = await Course.find({ students: req.user.id });
  res.json(courses);
});

module.exports = router;
