const express = require('express');
const router = express.Router();

const auth= require('../middleware/auth');
const role = require('../middleware/role');
const teacherController = require('../controller/teacherController');

router.post('/courses', auth, role("teacher"), teacherController.createCourse);
router.put('/courses/:id', auth, role("teacher"), teacherController.updateCourse);
router.delete('/courses/:id', auth, role("teacher"), teacherController.deleteCourse);
router.post('/lessons', auth, role("teacher"), teacherController.createLessons);

module.exports = router;