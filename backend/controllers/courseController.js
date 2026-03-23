const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");
const Review = require("../models/Review");

exports.createCourse = async (req, res) => {

  try {

    const { title, description, price } = req.body;

    const course = await Course.create({
      title,
      description,
      price,
      instructor: req.user.id
    });

    res.status(201).json({
      message: "Course created",
      course
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};
exports.getCourses = async (req, res) => {
  try {

    const courses = await Course.find().populate("instructor", "name email");

    res.json(courses);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};
exports.getCourseById = async (req, res) => {

  try {

    const course = await Course.findById(req.params.id)
      .populate("instructor", "name email");

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    res.json(course);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

exports.enrollCourse = async (req, res) => {

  try {

    const courseId = req.params.id;

    const enrollment = await Enrollment.create({
      student: req.user.id,
      course: courseId
    });

    res.json({
      message: "Successfully enrolled",
      enrollment
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};
exports.getMyCourses = async (req, res) => {

  try {

    const enrollments = await Enrollment.find({
      student: req.user.id
    }).populate({
      path: "course",
      populate: {
        path: "instructor",
        select: "name email"
      }
    });

    const courses = enrollments.map(e => e.course);

    res.json(courses);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};


exports.addReview = async (req, res) => {

  try {

    const { rating, comment } = req.body;

    const review = await Review.create({
      student: req.user.id,
      course: req.params.id,
      rating,
      comment
    });

    res.json({
      message: "Review added",
      review
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};