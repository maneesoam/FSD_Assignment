const mongoose = require('mongoose');
const Student = require('../models/Student');

exports.createStudent = async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ message: 'Student created successfully.', student });
  } catch (error) { next(error); }
};

exports.getStudents = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.minAge !== undefined) {
      const minAge = Number(req.query.minAge);
      if (!Number.isFinite(minAge)) return res.status(400).json({ message: 'minAge must be a valid number.' });
      filter.age = { $gte: minAge };
    }
    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.json(students);
  } catch (error) { next(error); }
};

exports.getStudentById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid student ID format.' });
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found.' });
    res.json(student);
  } catch (error) { next(error); }
};

exports.updateStudent = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid student ID format.' });
    const allowed = ['name', 'email', 'age', 'course', 'enrollmentDate'];
    const updates = {};
    for (const key of allowed) if (req.body[key] !== undefined) updates[key] = req.body[key];
    if (!Object.keys(updates).length) return res.status(400).json({ message: 'Provide at least one field to update.' });
    const student = await Student.findByIdAndUpdate(
      req.params.id, { $set: updates }, { new: true, runValidators: true }
    );
    if (!student) return res.status(404).json({ message: 'Student not found.' });
    res.json({ message: 'Student updated successfully.', student });
  } catch (error) { next(error); }
};

exports.deleteStudent = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid student ID format.' });
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found.' });
    res.json({ message: 'Student deleted successfully.', student });
  } catch (error) { next(error); }
};
