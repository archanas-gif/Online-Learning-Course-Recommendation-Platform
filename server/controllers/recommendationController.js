const Course = require("../models/Course");

const getRecommendations = async (
  req,
  res
) => {
  try {
    const { category } = req.query;

    const courses = await Course.find({
      category,
    });

    res.json(courses);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getRecommendations,
};