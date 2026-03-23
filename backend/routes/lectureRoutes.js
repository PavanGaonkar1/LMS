const express = require("express");
const router = express.Router();

const { createLecture,getCourseLectures, markLectureComplete } = require("../controllers/lectureController");

const protect = require("../middleware/authMiddleware");

router.post("/:courseId", protect, createLecture);
router.get("/course/:courseId", protect, getCourseLectures);

router.post("/complete/:lectureId", protect, markLectureComplete);

module.exports = router;