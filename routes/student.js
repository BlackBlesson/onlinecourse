const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth')
const role = require('../middleware/role')
const studentController = require('../controller/studentController');

router.get('/courses', auth, role("student"), studentController.viewCourse);
router.get('/courses/lessons/:id', auth, role("student"), studentController.viewLessons);
router.put('/courses/lessons/:id/progress', auth, role("student"), studentController.updateProgress);

module.exports = router;