const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const {
  getStudents,
  getStudent,
  createStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");
const router = express.Router();
// Student + Admin
router.get("/", authMiddleware, getStudents);
// Student + Admin
router.get("/:id", authMiddleware, getStudent);
// Admin only
router.post("/", authMiddleware, roleMiddleware("admin"), createStudent);
// Admin only
router.put("/:id", authMiddleware, roleMiddleware("admin"), updateStudent);
// Admin only
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteStudent);
module.exports = router;
