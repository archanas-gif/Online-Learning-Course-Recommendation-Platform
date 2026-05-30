const Enrollment = require("../models/Enrollment");

const enrollCourse = async (req, res) => {
  try {
    const { userId, courseId } = req.body;

    const existing = await Enrollment.findOne({
      userId,
      courseId,
    });

    if (existing) {
      return res.status(400).json({
        message: "Already Enrolled",
      });
    }

    const enrollment =
      await Enrollment.create({
        userId,
        courseId,
      });

    res.status(201).json(enrollment);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getEnrollments = async (
  req,
  res
) => {
  try {
    const enrollments =
      await Enrollment.find()
        .populate("courseId")
        .populate("userId");

    res.json(enrollments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  enrollCourse,
  getEnrollments,
};