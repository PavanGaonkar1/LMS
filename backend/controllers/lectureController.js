const Lecture = require("../models/Lecture");
const Progress = require("../models/Progress");

exports.createLecture = async (req, res) => {

  try {

    const { title, description, videoUrl } = req.body;

    const lecture = await Lecture.create({
      title,
      description,
      videoUrl,
      course: req.params.courseId
    });

    res.json({
      message: "Lecture created",
      lecture
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};
exports.getCourseLectures = async (req, res) => {

  try {

    const lectures = await Lecture.find({
      course: req.params.courseId
    });

    res.json(lectures);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};
exports.markLectureComplete = async (req, res) => {

  try {

    const lectureId = req.params.lectureId;

    const progress = await Progress.create({
      student: req.user.id,
      lecture: lectureId
    });

    res.json({
      message: "Lecture marked complete",
      progress
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};