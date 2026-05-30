const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: String,

    description: String,

    instructor: String,

    category: String,

    tags: [String],

    duration: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Course", courseSchema);