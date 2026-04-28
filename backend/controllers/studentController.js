const Student = require('../models/Student');
const { Op } = require('sequelize');

exports.getStudents = async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};
    
    if (search) {
      query = {
        where: {
          [Op.or]: [
            { name: { [Op.like]: `%${search}%` } },
            { email: { [Op.like]: `%${search}%` } },
            { course: { [Op.like]: `%${search}%` } }
          ]
        }
      };
    }

    const students = await Student.findAll(query);
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.addStudent = async (req, res) => {
  try {
    const { name, email, course, year } = req.body;

    const studentExists = await Student.findOne({ where: { email } });
    if (studentExists) {
      return res.status(400).json({ message: 'Student with this email already exists' });
    }

    const student = await Student.create({ name, email, course, year });
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, course, year } = req.body;

    const student = await Student.findByPk(id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    student.name = name || student.name;
    student.email = email || student.email;
    student.course = course || student.course;
    student.year = year || student.year;

    await student.save();
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findByPk(id);
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    await student.destroy();
    res.json({ message: 'Student removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await Student.count();
    const uniqueCourses = await Student.count({ distinct: true, col: 'course' });
    
    // Simple mock for chart data: grouping by course
    const courseDistribution = await Student.findAll({
      attributes: ['course', [Student.sequelize.fn('COUNT', 'id'), 'count']],
      group: ['course']
    });

    res.json({
      totalStudents,
      uniqueCourses,
      courseDistribution
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
