const express = require('express');
const router = express.Router();


const { addStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
 } = require('../controllers/studentController');


// to  add student
router.post('/add', addStudent);

// get students
router.get('/', getStudents);

// get student by id
router.get('/:id', getStudentById);

// update student
router.put('/:id', updateStudent);

// delete student
router.delete('/:id', deleteStudent);

// test route
router.get('/', (req, res) => {
  res.send('Student API working');
});




module.exports = router;


