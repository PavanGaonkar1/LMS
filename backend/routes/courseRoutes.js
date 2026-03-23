const express = require("express");
const router = express.Router();

const { createCourse, getCourses, getCourseById, enrollCourse,getMyCourses,addReview } = require("../controllers/courseController");

const protect = require("../middleware/authMiddleware");

router.post("/create", protect, createCourse);

router.get("/", getCourses);

router.get("/my-courses", protect, getMyCourses);

router.get("/:id", getCourseById);

router.post("/:id/enroll", protect, enrollCourse);

router.post("/:id/review", protect, addReview);
module.exports = router;