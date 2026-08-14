const Student = require("../models/Student");
const getAllStudents = async () => {
  return await Student.find().sort({ createdAt: -1 });
};
const getStudentById = async (id) => {
  return await Student.findById(id);
};
const createStudent = async (data) => {
  return await Student.create(data);
};
const updateStudent = async (id, data) => {
  return await Student.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
};
const deleteStudent = async (id) => {
  return await Student.findByIdAndDelete(id);
};
module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};
