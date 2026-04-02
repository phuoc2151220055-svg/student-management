const Student = require('../models/Student');

// GET all students
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.json({
      success: true,
      data: students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET student by ID
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }
    res.json({
      success: true,
      data: student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// POST create student
exports.createStudent = async (req, res) => {
  try {
    const { name, studentId, email, phone, class: className, gpa } = req.body;

    if (!name || !studentId || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name, Student ID, and Email are required',
      });
    }

    const newStudent = new Student({
      name,
      studentId,
      email,
      phone,
      class: className,
      gpa,
    });

    const savedStudent = await newStudent.save();
    res.status(201).json({
      success: true,
      data: savedStudent,
      message: 'Student created successfully',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// PUT update student
exports.updateStudent = async (req, res) => {
  try {
    const { name, email, phone, class: className, gpa } = req.body;
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      { name, email, phone, class: className, gpa },
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    res.json({
      success: true,
      data: updatedStudent,
      message: 'Student updated successfully',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE student
exports.deleteStudent = async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);
    if (!deletedStudent) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    res.json({
      success: true,
      data: deletedStudent,
      message: 'Student deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
