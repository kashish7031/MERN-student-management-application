const Student = require('../models/Student');

// add new student
const addStudent = async (req, res) => {
  try {
    const studentData = req.body;

    const student = new Student(studentData);
    await student.save();

    res.status(201).json(student);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Failed to add student' });
  }
};


// get all students (with filters)
const getStudents = async (req, res) => {
  try {
    const filters = req.query; // whatever comes from query params

    const students = await Student.find(filters);
    res.status(200).json(students);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Failed to fetch students' });
  }
};

// get single student by id
const getStudentById = async (req, res) => {
  try {
    const studentId = req.params.id;

    const student = await Student.findById(studentId);

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.status(200).json(student);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Failed to fetch student' });
  }
};

// update student by id
const updateStudent = async (req, res) => {
  try {
    const studentId = req.params.id;
    const updatedData = req.body;

    const updatedStudent = await Student.findByIdAndUpdate(
      studentId,
      updatedData,
      { new: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.status(200).json(updatedStudent);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Failed to update student' });
  }
};

// delete student by id
const deleteStudent = async (req, res) => {
  try {
    const studentId = req.params.id;

    const deletedStudent = await Student.findByIdAndDelete(studentId);

    if (!deletedStudent) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.status(200).json({ message: 'Student deleted successfully' });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Failed to delete student' });
  }
};


module.exports = {
  addStudent,
  getStudents, 
  getStudentById,
    updateStudent,
    deleteStudent
};


