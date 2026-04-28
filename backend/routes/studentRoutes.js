const express = require('express');
const router = express.Router();
const { 
  getStudents, 
  addStudent, 
  updateStudent, 
  deleteStudent,
  getDashboardStats
} = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware');

// All student routes are protected
router.use(protect);

router.route('/')
  .get(getStudents)
  .post(addStudent);

router.route('/stats')
  .get(getDashboardStats);

router.route('/:id')
  .put(updateStudent)
  .delete(deleteStudent);

module.exports = router;
